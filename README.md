# FitnessApp

An all-in-one fitness app: track calories and workouts, get recipe and workout suggestions tailored to your budget and equipment, see your daily calorie/macro targets, and follow your progress over time.

> **Note on the name:** "FitnessApp" is a working name. Renaming later is a small job — see [Renaming the app](#renaming-the-app) below.

## Features

- **Calorie budget** — enter your sex, date of birth, height, weight, activity level, and goal (lose/maintain/gain, with a target rate) to get your BMR, TDEE, a daily calorie budget, and a macro split (protein/carbs/fat), computed with the Mifflin-St Jeor equation.
- **Food logging** — log meals by calories/macros, grouped by meal (breakfast/lunch/dinner/snack), with running totals and remaining calories for the day.
- **Recipes** — browse a seeded recipe library, filter by tag, get suggestions that fit your remaining calories for the day, and find lower-calorie alternatives to a given recipe.
- **Workout logging** — log workouts (strength/cardio/mobility) with duration; calories burned are estimated automatically from your weight if not provided.
- **Workout suggestions** — get a suggested workout built from an exercise library, filtered by the equipment you have available and the time you have.
- **Weigh-ins & progress** — log your weight over time and see a progress dashboard: weight trend, calories vs. budget over time, workout totals, calories burned, and a daily logging streak.
- **Motivational quotes** — a fresh quote every day on the dashboard.

## Stack

- **Backend**: Node.js + TypeScript, Express, Prisma + SQLite, JWT auth, Zod validation. See [backend/README.md](backend/README.md).
- **Frontend**: React + TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, Recharts. See [frontend/README.md](frontend/README.md).

## Getting started

You need two terminals — one for the backend, one for the frontend.

```bash
# Terminal 1 — backend (http://localhost:4000)
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev

# Terminal 2 — frontend (http://localhost:5173)
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`, register an account, complete the profile setup, and start logging.

## Project layout

```
FitnessApp/
  backend/   # Express API, Prisma schema + migrations, seed data
  frontend/  # React app (pages, components, API client, hooks)
```

## Renaming the app

The name is centralized in a couple of places:

- `frontend/src/config.ts` — `APP_NAME` constant (shown in the UI).
- `backend/package.json` / `frontend/package.json` — the `name` field.
- This README and the two subproject READMEs.

There's no hardcoded name anywhere else in the source.
