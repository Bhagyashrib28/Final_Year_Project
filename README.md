# 🏡 Homiq

**Find your home. Settle in. We've got the rest covered.**

Homiq is a property discovery and home-services platform designed to simplify the process of finding a home and everything that comes after.

Inspired by the idea of making home searching more convenient, Homiq aims to bring property rentals, property sales, personalized recommendations, and essential home services together in one place.

## 🚀 Project Overview

Currently, Homiq focuses on its frontend interface and rental property listings. The project is being developed as a team-based final-year engineering project, with plans to expand into a comprehensive housing and home-services platform.

## ✨ Features

### Currently Available
- Property listing interface
- Rental property search
- Property browsing and discovery

### Planned Features
- **Buy & Rent:** Search for properties available for both sale and rent.
- **Personalized Recommendations:** Discover properties based on individual preferences, requirements, and lifestyle.
- **Smart Property Matching:** Find homes that better match users' needs.
- **Home Services:** Access services such as:
  - Housekeeping and cleaning
  - Painters and maintenance
  - Packers and movers
  - Furniture and furnishing services
  - Other essential household services

## 🛠️ Tech Stack

| Component | Technology |
|---|---|
| Frontend | TypeScript |
| Backend | Python |
| Development | Team-based development |

*Additional frameworks, libraries, and tools will be documented as development progresses.*

## 🔮 Vision

Our vision is to make Homiq more than just a property-search platform.

From discovering the right property to moving in and managing everyday home requirements, Homiq aims to provide a convenient, connected experience throughout the journey.

## 👥 Project Information

- **Project:** Homiq
- **Type:** Final Year Engineering Project
- **Development:** Team Project
- **Status:** In Development

---

*Homiq – Making finding a home and making it yours easier.*


<!-- Authentication  -->
# HomiQ – Smart Real Estate Platform

HomiQ is an AI-powered smart real estate platform designed to simplify property searching, listing, verification, and management.

The platform connects buyers, tenants, property owners, sellers, and service providers through a unified system.

## 1. Project Overview

HomiQ aims to provide:

- Property search and filtering.
- User registration and login.
- Email OTP verification.
- Forgot password and password reset.
- Role-based user access.
- Owner and service provider dashboards.
- AI-powered property recommendations.
- Property price prediction.
- Property listing verification.
- Virtual property tours.

## 2. Technology Stack

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

### Backend
- Python 3.11
- Django 5.1
- Django REST Framework

### Database
- PostgreSQL 16

### Email Authentication
- Gmail SMTP
- Google App Password
- Email-based OTP verification

## 3. Project Structure

```text
Final_Year_Project/
│
├── backend/
│   ├── accounts/
│   │   ├── migrations/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── services.py
│   │   ├── views.py
│   │   └── urls.py
│   │
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   │
│   ├── manage.py
│   ├── requirements.txt
│   ├── docker-compose.yml
│   └── .env.example
│
├── homiq-frontend/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── lib/
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## 4. Software Requirements

Install the following software:

1. Git
2. Node.js (LTS)
3. Python 3.11
4. PostgreSQL 16 or Docker Desktop
5. Visual Studio Code

## 5. Clone the Repository

Open PowerShell:

```powershell
git clone https://github.com/Bhagyashrib28/Final_Year_Project.git

cd Final_Year_Project
```

Open the project in VS Code:

```powershell
code .
```

## 6. Database Configuration

HomiQ uses PostgreSQL.

You can install PostgreSQL locally or use Docker Desktop.

To start the database using Docker:

```powershell
cd backend
docker compose up -d db
```

The database configuration is available in `backend/docker-compose.yml`.

Ensure that the database name, username, password, host, and port match your Django configuration.

## 7. Backend Setup

Open a new VS Code terminal.

Navigate to the backend:

```powershell
cd backend
```

Create a Python virtual environment:

```powershell
py -3.11 -m venv venv
```

Activate the environment:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r requirements.txt
```

### Configure Environment Variables

Create a `.env` file inside the backend folder.

```powershell
Copy-Item .env.example .env
```

Open the `.env` file:

```powershell
notepad .env
```

Configure the database and email settings using the following variable names:

```env
DJANGO_SECRET_KEY=your-secret-key
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=homiq
DB_USER=homiq_user
DB_PASSWORD=your-database-password
DB_HOST=localhost
DB_PORT=5432

FRONTEND_ORIGIN=http://localhost:3000

DEFAULT_FROM_EMAIL=HomiQ <YOUR_GMAIL_ADDRESS>

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=YOUR_GMAIL_ADDRESS
EMAIL_HOST_PASSWORD=YOUR_GOOGLE_APP_PASSWORD
```

Replace the placeholders with the actual configuration values.

## 8. Gmail SMTP Configuration – Important

HomiQ uses the project owner's Gmail account as its official email sender.

**All team members should use the same authorized HomiQ Gmail SMTP account when testing email OTP authentication.**

For example:

- Email host: `smtp.gmail.com`
- Port: `587`
- Security: TLS
- Sender email: Project owner's Gmail account
- Password: Project owner's Google App Password

### How Email OTP Works

1. A user enters their email address during signup.
2. Django generates a six-digit OTP.
3. Django sends the OTP through the configured Gmail SMTP account.
4. The OTP arrives in the user's registered email inbox.
5. The user enters the OTP on the verification page.
6. Django validates the OTP and verifies the account.

**Important:**

- OTP emails are sent from the configured HomiQ Gmail account.
- OTPs are delivered to the individual user's registered email address.
- Team members do not need separate Gmail accounts for sending OTPs.
- Use a Google App Password instead of your normal Gmail password.
- Never upload `.env` or share credentials publicly.
- Share SMTP credentials only with authorized team members through a secure channel.
- The project owner's Gmail account may be subject to Google's sending limits and security restrictions.

## 9. Database Migration

After configuring PostgreSQL and the backend environment, run:

```powershell
python manage.py migrate
```

This creates the required database tables.

## 10. Start the Django Backend

Run:

```powershell
python manage.py runserver
```

Backend URL:

http://127.0.0.1:8000/

## 11. Frontend Setup

Open another VS Code terminal.

Navigate to the frontend folder:

```powershell
cd homiq-frontend
```

Install frontend dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

Frontend URL:

http://localhost:3000/

## 12. Run the Complete Project

Both servers must run simultaneously.

| Component | Command | Address |
|---|---|---|
| Frontend | `npm run dev` | http://localhost:3000 |
| Backend | `python manage.py runserver` | http://127.0.0.1:8000 |

Open the frontend URL in your browser to use HomiQ.

## 13. Authentication Features

The current authentication module includes:

- User signup.
- Email OTP verification.
- User login.
- Forgot password.
- Reset password.
- Role-based access.
- Owner dashboard.
- Provider dashboard.

Email OTP authentication requires a working Gmail SMTP configuration.

## 14. Git Workflow for Team Members

Do not directly modify the main branch when developing new features.

Create a separate feature branch:

```powershell
git checkout main
git pull origin main
git checkout -b feature/your-feature-name
```

After completing the changes:

```powershell
git add .
git commit -m "Describe your changes"
git push -u origin feature/your-feature-name
```

Create a Pull Request on GitHub for review and merging.

## 15. Security Guidelines

- Never upload `.env` files.
- Never upload passwords, API keys, or SMTP credentials.
- Keep Google App Passwords private.
- Do not commit Python virtual environments or `node_modules`.
- Use feature branches for development.
- Review code before merging into the main branch.

## 16. GitHub Repository

Project Repository:

https://github.com/Bhagyashrib28/Final_Year_Project

---

**HomiQ – Smart Real Estate Platform**

Developed as a Final Year BE Information Technology Project.

**Academic Year:** 2026–2027