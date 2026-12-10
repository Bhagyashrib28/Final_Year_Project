
import secrets
import hashlib
from datetime import timedelta

from django.conf import settings
from django.core.mail import send_mail
from django.utils import timezone

from .models import OTPVerification


def issue_otp(user, purpose):
    raw = f'{secrets.randbelow(1_000_000):06d}'

    OTPVerification.objects.filter(
        user=user,
        purpose=purpose,
        consumed=False
    ).update(consumed=True)

    OTPVerification.objects.create(
        user=user,
        purpose=purpose,
        channel='email',
        code_hash=hashlib.sha256(raw.encode()).hexdigest(),
        expires_at=timezone.now() + timedelta(minutes=5)
    )

    message = (
        f'Your HomiQ verification code is {raw}. '
        'It expires in 5 minutes. Do not share this code.'
    )

    send_mail(
        'Your HomiQ verification code',
        message,
        settings.DEFAULT_FROM_EMAIL,
        [user.email],
        fail_silently=False
    )


def verify_otp(user, purpose, raw):
    record = OTPVerification.objects.filter(
        user=user,
        purpose=purpose,
        consumed=False
    ).order_by('-created_at').first()

    if not record or record.expires_at <= timezone.now():
        return False

    if record.attempts >= 5:
        return False

    record.attempts += 1

    valid = secrets.compare_digest(
        record.code_hash,
        hashlib.sha256(raw.encode()).hexdigest()
    )

    if valid:
        record.consumed = True

    record.save(update_fields=['attempts', 'consumed'])

    return valid
