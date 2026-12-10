from django.urls import path
from .views import SignupView, VerifySignupView, LoginView, ForgotPasswordView, ResetPasswordView, MeView
urlpatterns=[path('signup/',SignupView.as_view()),path('verify-signup/',VerifySignupView.as_view()),path('login/',LoginView.as_view()),path('forgot-password/',ForgotPasswordView.as_view()),path('reset-password/',ResetPasswordView.as_view()),path('me/',MeView.as_view())]
