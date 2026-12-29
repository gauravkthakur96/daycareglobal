# Daycare Global

Daycare Global is a marketplace for daycares, play schools, and playing arenas. Parents can search listings and request a booking. Providers can list a space and manage slots. Admins can review bookings and listings.

The project is split into two apps:

- `frontend/` — React and JavaScript, built with Vite
- `backend/` — Python FastAPI API

The API stores data in SQL. Locally it uses a SQLite file at `backend/daycare.db`. To use Postgres, set `DATABASE_URL` before starting the backend, for example:

```bash
export DATABASE_URL="postgresql+psycopg://user:pass@localhost:5432/daycare"
```

## Run locally

You need Node.js and Python 3.9 or newer.

### Backend

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The API runs at http://127.0.0.1:8000. Interactive docs are at http://127.0.0.1:8000/docs.

On first start, the backend creates the database and adds demo listings plus these accounts:

| Role | Email | Password |
|---|---|---|
| Parent | parent@daycareglobal.com | parent123 |
| Provider | provider@daycareglobal.com | provider123 |
| Admin | admin@daycareglobal.com | admin123 |

### Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://127.0.0.1:5173. The Vite dev server forwards `/api` and `/uploads` to the backend.

## What you can do

- Browse and search active listings by city and type
- Sign up as a parent or a provider
- Request a booking for a slot
- See and cancel your own pending bookings
- As a provider, edit the listing and add, pause, or delete slots
- As an admin, confirm bookings and change listing status

New provider listings start as pending and stay hidden from search until an admin marks them active.

## Project layout

```text
frontend/          React app
  src/pages/       Screens
  src/lib/api.js   Calls to the FastAPI backend
backend/
  app/main.py      FastAPI app
  app/models.py    SQL tables
  app/routers/     Auth, providers, bookings, uploads
  requirements.txt Python packages
```
