
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import SignupSerializer
from .services import issue_otp, verify_otp
from .models import OTPVerification

User = get_user_model()


def user_payload(user):
    return {
        'id': user.id,
        'name': user.get_full_name(),
        'email': user.email,
        'phone': user.phone,
        'role': user.role
    }


def token_response(user):
    refresh = RefreshToken.for_user(user)
    return {
        'access': str(refresh.access_token),
        'refresh': str(refresh),
        'user': user_payload(user)
    }


class SignupView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        s = SignupSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        d = s.validated_data

        try:
            with transaction.atomic():
                user = User.objects.create_user(
                    email=d['email'].lower(),
                    phone=d['phone'],
                    first_name=d['first_name'],
                    last_name=d.get('last_name', ''),
                    role=d['role'],
                    password=d['password'],
                    is_active=False
                )

                issue_otp(user, OTPVerification.Purpose.SIGNUP)

        except Exception as e:
            return Response({'detail': str(e)}, status=400)

        return Response({
            'detail': 'Email OTP sent. Verify your account to complete registration.',
            'channel': 'email'
        }, status=201)


class VerifySignupView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        identifier = request.data.get('identifier', '').strip()
        code = request.data.get('otp', '').strip()

        user = User.objects.filter(email__iexact=identifier).first()

        if not user or user.is_active:
            return Response(
                {'detail': 'Registration could not be verified.'},
                status=400
            )

        if not verify_otp(user, OTPVerification.Purpose.SIGNUP, code):
            return Response(
                {'detail': 'Invalid or expired OTP.'},
                status=400
            )

        user.is_active = True
        user.email_verified = True

        user.save(update_fields=['is_active', 'email_verified'])

        return Response({'detail': 'Account verified. Please log in.'})


class LoginView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        identifier = request.data.get('identifier', '').strip()
        password = request.data.get('password', '')

        user = (
            User.objects.filter(email__iexact=identifier).first()
            or User.objects.filter(phone=identifier).first()
        )

        if not user:
            return Response(
                {'detail': 'Account not registered. Please create an account first.'},
                status=404
            )

        if not user.is_active:
            return Response(
                {'detail': 'Please verify your account before logging in.'},
                status=403
            )

        user = authenticate(request, email=user.email, password=password)

        if not user:
            return Response(
                {'detail': 'Invalid email/phone or password.'},
                status=400
            )

        return Response(token_response(user))


class ForgotPasswordView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        identifier = request.data.get('identifier', '').strip()

        user = User.objects.filter(email__iexact=identifier).first()

        if not user:
            return Response(
                {'detail': 'This email is not registered. Please create an account first.'},
                status=404
            )

        try:
            issue_otp(user, OTPVerification.Purpose.PASSWORD_RESET)
        except Exception as e:
            return Response({'detail': str(e)}, status=400)

        return Response({
            'detail': 'Password reset OTP sent to your email.',
            'identifier': user.email
        })


class ResetPasswordView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        identifier = request.data.get('identifier', '').strip()
        otp = request.data.get('otp', '').strip()
        password = request.data.get('password', '')
        confirm = request.data.get('confirm_password', '')

        user = User.objects.filter(email__iexact=identifier).first()

        if not user:
            return Response(
                {'detail': 'Account not registered.'},
                status=404
            )

        if password != confirm:
            return Response({'detail': 'Passwords do not match.'}, status=400)

        try:
            validate_password(password, user)
        except Exception as e:
            return Response({'detail': list(e.messages)}, status=400)

        if not verify_otp(user, OTPVerification.Purpose.PASSWORD_RESET, otp):
            return Response({'detail': 'Invalid or expired OTP.'}, status=400)

        user.set_password(password)
        user.save(update_fields=['password'])

        return Response({
            'detail': 'Password reset successful. Please log in.'
        })


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(user_payload(request.user))
