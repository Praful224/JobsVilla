# JobsVilla

JobsVilla is a modern career ecosystem for tech candidates. The MVP focuses on daily tech job discovery, job filtering, admin job management, and Telegram automation, with mentorship and mock interview flows prepared as product modules.

## Tagline Options

- Your Gateway to Tech Careers
- Find Jobs. Learn Skills. Grow Faster.
- Daily Tech Jobs & Career Guidance
- Jobs, Mentorship & Mock Interviews - All in One Place
- Build Your Tech Career with JobsVilla

## What Is Included

- Next.js + TypeScript + Tailwind frontend with a SaaS/glassmorphism landing page
- Jobs page with search, filters, sorting UI, pagination UI, save/share/apply actions
- Job details page with sticky apply card
- Login and register screens for candidate/mentor onboarding
- User dashboard with recommended jobs, upcoming sessions, notifications, and progress
- Admin dashboard for job management, analytics, and Telegram post tracking
- FastAPI backend with JWT auth, job CRUD, mentor APIs, PostgreSQL models, and Telegram service integration point
- Docker Compose for frontend, backend, and PostgreSQL
- GitHub Actions CI for frontend build/typecheck and backend syntax verification

## Tech Stack

Frontend:

- Next.js
- TypeScript
- Tailwind CSS
- ShadCN-inspired local UI primitives
- Framer Motion
- Lucide icons

Backend:

- FastAPI
- SQLAlchemy
- PostgreSQL
- JWT authentication
- Telegram Bot API service boundary

Deployment targets:

- Vercel for frontend
- Render or Railway for backend
- Neon PostgreSQL for managed database

## Project Structure

```txt
backend/
  app/
    config/
    dependencies/
    models/
    routes/
    schemas/
    services/
    utils/
  Dockerfile
  requirements.txt

frontend/
  app/
    admin/
    dashboard/
    jobs/
    login/
    register/
  components/
  lib/
  types/
  Dockerfile
  package.json

docker-compose.yml
```

## Local Development

Create local env files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Run the full stack with Docker:

```bash
docker compose up --build
```

Open:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API docs: http://localhost:8000/docs

PostgreSQL is intentionally not published to the host in `docker-compose.yml`. The backend still reaches it through the internal Docker hostname `db`. If you expose port `5432` in cloud workspaces such as Codespaces, their port scanners may hit the database with HTTP traffic and PostgreSQL will log `invalid length of startup packet`; that message is noisy but not an app crash.

Seed the backend after containers are up:

```bash
docker compose exec backend python -m app.seed
```

Default seeded admin:

```txt
email: admin@jobsvilla.com
password: admin12345
```

## API Overview

Authentication:

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/profile`

Jobs:

- `GET /jobs`
- `GET /jobs/{id}`
- `POST /jobs`
- `PUT /jobs/{id}`
- `DELETE /jobs/{id}`

Search examples:

- `GET /jobs?skill=python`
- `GET /jobs?location=remote`
- `GET /jobs?experience=2-4 years`

Mentors:

- `GET /mentors`
- `GET /mentors/{id}`
- `POST /mentors`

## Telegram Automation

The backend service is wired so an admin-created job can trigger Telegram posting:

```txt
Admin posts job -> PostgreSQL updated -> Telegram Bot API called -> Channel post published
```

Set these backend environment variables to activate it:

```txt
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHANNEL_ID=
```

## Next Build Priorities

1. Connect the frontend forms to the FastAPI endpoints.
2. Add migrations with Alembic before production deployment.
3. Add admin role management and protected frontend routes.
4. Add real application tracking and saved jobs tables.
5. Implement mentor availability, booking payments, and mock interview feedback.
6. Add email/push notifications and AI resume review modules.
