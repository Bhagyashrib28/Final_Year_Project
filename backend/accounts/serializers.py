
from rest_framework import serializers
from django.contrib.auth import get_user_model, password_validation

User = get_user_model()


class SignupSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=100)
    last_name = serializers.CharField(
        max_length=100,
        required=False,
        allow_blank=True
    )
    email = serializers.EmailField()
    phone = serializers.CharField(max_length=20)
    password = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True)

    role = serializers.ChoiceField(choices=User.Role.choices)

    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })

        if User.objects.filter(email__iexact=data['email']).exists():
            raise serializers.ValidationError({
                'email': 'This email is already registered.'
            })

        if User.objects.filter(phone=data['phone']).exists():
            raise serializers.ValidationError({
                'phone': 'This phone number is already registered.'
            })

        password_validation.validate_password(data['password'])

        return data
