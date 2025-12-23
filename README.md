# Reddington Global Consultancy - Corporate Website

Premium, conversion-focused corporate website for **Reddington Global Consultancy Pvt. Ltd.**

## Tech Stack

Frontend:
- React (Create React App) + CRACO
- React Router
- Tailwind CSS
- Framer Motion

Backend:
- FastAPI
- MongoDB (Motor async client)

## Repo Structure

- frontend/ - React app (pages, layout, UI components)
- backend/ - FastAPI API (forms, chat, content endpoints)
- tests/ - reserved for tests (minimal currently)
- design_guidelines.json - brand/styling reference

## Local Development

### Backend

Prereqs: Python 3.10+ and a running MongoDB.

1) Install dependencies
- `cd backend`
- `pip install -r requirements.txt`

2) Configure environment
- Update `backend/.env`

Common variables:
- `MONGODB_URL` (example: `mongodb://localhost:27017`)
- `DB_NAME` (example: `test_database`)

3) Run
- `uvicorn server:app --reload --host 0.0.0.0 --port 8000`

Health check:
- `GET http://localhost:8000/api/health`

### Frontend

Prereqs: Node.js 18+.

1) Install dependencies
- `cd frontend`
- `npm install`

2) Configure backend base URL
The frontend reads `REACT_APP_API_BASE_URL` (preferred) or `REACT_APP_BACKEND_URL`.

For local dev, set one of:
- `REACT_APP_API_BASE_URL=http://localhost:8000`
- `REACT_APP_BACKEND_URL=http://localhost:8000`

3) Run
- `npm start`

Build:
- `npm run build`

## Key Pages

- `/` (Home)
- `/about`
- `/services` and `/services/:serviceId`
- `/leadership`
- `/testimonials`
- `/case-studies`
- `/careers`
- `/insights` and `/insights/:slug`
- `/contact`

## Key API Endpoints

- `POST /api/leads`
- `POST /api/newsletter/subscribe`
- `POST /api/careers/apply`
- `POST /api/chat`
- `GET /api/services`
- `GET /api/team`
- `GET /api/testimonials`
- `GET /api/case-studies`
- `GET /api/blog/posts`
- `GET /api/blog/posts/{slug}`

## Optional: SMTP Notifications

If configured, the backend sends background SMTP notifications for:
- new leads
- career applications
- newsletter subscriptions

Env vars (in `backend/.env`):
- `SMTP_HOST`, `SMTP_PORT`
- `SMTP_USERNAME`, `SMTP_PASSWORD`
- `SMTP_FROM`
- `SMTP_TO` (or `SMTP_TO_LEADS`, `SMTP_TO_CAREERS`, `SMTP_TO_NEWSLETTER`)
- `SMTP_USE_TLS` (default `true`)

If SMTP is not configured, notifications are skipped safely.
