# FitnessApp — Frontend

The frontend client for FitnessApp (working name — the product will likely be
renamed later; the display name is centralized in `src/config.ts` as
`APP_NAME` so a rename only touches one place).

React + TypeScript + Vite, styled with Tailwind CSS, routed with React Router,
and talking to the backend API through a small typed fetch/axios client backed
by TanStack Query. Charts are built with Recharts.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The dev server runs at `http://localhost:5173`. `npm run build` type-checks
(`tsc -b`) and produces a production bundle in `dist/`.

### Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3001/api` | Base URL of the backend API |

`.env` is git-ignored; `.env.example` documents the variable and is committed.
This frontend expects the backend (Express + Prisma + SQLite, JWT auth) to be
running separately — see the API contract below. The UI works standalone
(handles loading/error/empty states) even if the backend isn't reachable yet.

## Project structure

```
src/
  api/          typed fetch functions per resource (auth, users, food, ...)
  components/   shared UI (Button, Card, Input, ...) + layout + charts
  context/      AuthContext (JWT/session state, localStorage-backed)
  hooks/        TanStack Query hooks per resource (useFood, useWorkouts, ...)
  pages/        one file per route/screen
  types/        shared TypeScript types mirroring the API contract
  utils/        small helpers (date formatting)
```

Auth token + user are persisted in `localStorage`; an axios interceptor
attaches `Authorization: Bearer <token>` to every request and clears the
stored token on a 401 response.

## Pages

- **Login / Register** (`/login`, `/register`) — email+password forms, store
  the JWT on success and redirect into the app (new accounts land on
  onboarding).
- **Onboarding** (`/onboarding`) — collects sex, date of birth, height,
  weight, activity level, goal and target rate; saves via
  `PUT /users/me`, then displays the computed calorie budget and macro split.
- **Dashboard** (`/`) — today's motivational quote, a calorie-budget progress
  ring (consumed vs. budget for today), quick-add shortcuts to Food/Workouts,
  and a progress snippet (streak + a weight-trend sparkline).
- **Food** (`/food`) — today's entries grouped by meal (breakfast/lunch/
  dinner/snack), remaining calories, an add-entry form, delete, and a date
  picker to browse other days.
- **Recipes** (`/recipes`, `/recipes/:id`) — browse/filter recipes by tag, a
  "suggest for my remaining calories today" action, a detail view
  (ingredients/instructions/macros), and a "lower-calorie alternatives"
  action on the detail page.
- **Workouts** (`/workouts`) — log a workout, list a day's workouts (with a
  date picker), delete entries, and a "suggest a workout" panel (minutes,
  equipment, goal) that renders a generated plan.
- **Progress** (`/progress`) — a weight-trend line chart, a calories-vs-budget
  chart, and stat tiles for streak / total workouts / calories burned, with a
  7/30/90-day range switch.

All authenticated pages share a responsive `Layout` (sidebar nav on desktop,
top bar + bottom tab bar on mobile) with a logout button. Routes other than
`/login` and `/register` redirect to `/login` when there's no stored token.

## Notes / deviations from the spec

- The API contract lists `avgCaloriesVsBudget` as a single summary number on
  `GET /progress/summary`, but the Progress page's "calories vs. budget over
  time" chart needs a per-day series. The frontend accepts either shape
  (`number | { date, calories, budget }[]`) — a plain number renders as a stat
  tile, an array renders the chart. Whichever shape the backend ends up
  returning, no frontend change should be needed.
- Recipe suggestions, workout suggestions, and calorie budget all depend on
  backend logic that isn't running during frontend development; every query
  has loading/error/empty states so the UI degrades gracefully if a request
  fails or the backend isn't reachable yet.
