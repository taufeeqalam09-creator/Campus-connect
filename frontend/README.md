# CampusConnect frontend

React + Vite frontend for the CampusConnect FastAPI backend.

## Run locally

1. Start the backend from `backend` with `uvicorn app.main:app --reload` (the backend needs its Supabase credentials in `backend/.env`).
2. In this folder, run `npm.cmd install` and `npm.cmd run dev` from PowerShell. In Command Prompt, use `npm install` and `npm run dev`.
3. Open the local URL printed by Vite.

Copy `.env.example` to `.env` to configure the API URL or student ID. The default API URL is `http://127.0.0.1:8000`; the default student ID matches the backend's seeded test student.

## Screens

- `/` — Search and filter campus events.
- `/events/:id` — View event details and register.
- `/registrations` — View the current student's registrations.
