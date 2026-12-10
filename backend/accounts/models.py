from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models
from django.conf import settings

class HomiQUserManager(BaseUserManager):
    use_in_migrations = True
    def create_user(self, email, phone, role, password=None, **extra_fields):
        if not email:
            raise ValueError('An email address is required.')
        user = self.model(email=self.normalize_email(email), phone=phone, role=role, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user
    def create_superuser(self, email, phone, role='buyer', password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)
        if extra_fields.get('is_staff') is not True or extra_fields.get('is_superuser') is not True:
            raise ValueError('Superuser must have is_staff=True and is_superuser=True.')
        return self.create_user(email, phone, role, password, **extra_fields)

class User(AbstractUser):
    class Role(models.TextChoices):
        BUYER='buyer','Buyer/Tenant'
        OWNER='owner','Owner/Seller'
        PROVIDER='provider','Service Provider'
    username = None
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, unique=True)
    role = models.CharField(max_length=20, choices=Role.choices)
    email_verified = models.BooleanField(default=False)
    phone_verified = models.BooleanField(default=False)
    objects = HomiQUserManager()
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['phone', 'role', 'first_name', 'last_name']
    def __str__(self): return self.email

class OTPVerification(models.Model):
    class Purpose(models.TextChoices):
        SIGNUP='signup','Signup'
        PASSWORD_RESET='password_reset','Password reset'
    class Channel(models.TextChoices):
        EMAIL='email','Email'
        SMS='sms','SMS'
    user = models.ForeignKey(settings.AUTH_USER_MODEL,on_delete=models.CASCADE,related_name='otp_codes')
    purpose = models.CharField(max_length=20,choices=Purpose.choices)
    channel = models.CharField(max_length=10,choices=Channel.choices)
    code_hash = models.CharField(max_length=128)
    expires_at = models.DateTimeField()
    attempts = models.PositiveSmallIntegerField(default=0)
    consumed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
