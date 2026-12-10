# HomiQ Django authentication backend

## Setup (Windows PowerShell)
1. Install Python 3.11+ and Docker Desktop (or PostgreSQL 16).
2. `cd backend`
3. `py -m venv venv; .\venv\Scripts\Activate.ps1`
4. `pip install -r requirements.txt`
5. `Copy-Item .env.example .env` and edit `.env` with a strong `DJANGO_SECRET_KEY`, PostgreSQL password, SMTP credentials, and Twilio credentials for SMS.
6. Start PostgreSQL: `docker compose up -d db`
7. `python manage.py makemigrations accounts`
8. `python manage.py migrate`
9. `python manage.py createsuperuser`
10. `python manage.py runserver`

API base URL: `http://127.0.0.1:8000/api/auth/`

- `POST signup/`: first_name, last_name, email, phone (E.164 e.g. +919876543210), password, confirm_password, role (buyer|owner|provider), channel (email|sms)
- `POST verify-signup/`: identifier (email or phone), otp
- `POST login/`: identifier, password. Returns JWT access/refresh tokens and user.
- `POST forgot-password/`: identifier, channel (email|sms)
- `POST reset-password/`: identifier, otp, password, confirm_password
- `GET me/`: Authorization: Bearer <access>

Email delivery requires valid SMTP configuration. SMS requires a Twilio account, a sender number, and verified/eligible destination numbers according to Twilio account status. Never commit `.env` or real credentials. Use HTTPS, a production secret key, DEBUG=False, secure deployment settings, and provider rate limits before production.
