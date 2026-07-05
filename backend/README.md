# FitnessApp Backend

Backend API for an all-in-one fitness app (working name "FitnessApp" — will be renamed later). Handles auth, user profiles/calorie budgeting, nutrition logging, recipes, workout logging + suggestions, an exercise library, motivational quotes, and progress tracking.

## Stack

- Node.js + TypeScript (strict mode)
- Express
- Prisma ORM + SQLite (file-based, zero external setup)
- JWT auth (`jsonwebtoken` + `bcrypt`)
- Zod for request validation
- `ts-node-dev` for local dev reloading

## Setup

```bash
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev
```

The server starts on `http://localhost:4000` by default (see `.env`).

### Environment variables (`.env`)

| Variable       | Description                                  |
| -------------- | --------------------------------------------- |
| `PORT`         | HTTP port (default `4000`)                     |
| `JWT_SECRET`   | Secret used to sign/verify JWTs                |
| `DATABASE_URL` | SQLite file path, e.g. `file:./dev.db`         |

## Scripts

| Script                  | Description                                    |
| ----------------------- | ----------------------------------------------- |
| `npm run dev`           | Start the dev server with hot reload             |
| `npm run build`         | Type-check and compile to `dist/`                |
| `npm start`             | Run the compiled server (`dist/index.js`)        |
| `npm run prisma:migrate`| Run/create a Prisma migration                    |
| `npm run prisma:generate`| Regenerate the Prisma client                    |
| `npm run prisma:seed`  | Re-run the seed script (`prisma/seed.ts`)        |

## Project layout

```
src/
  index.ts              # process entrypoint (starts the HTTP server)
  app.ts                 # express app + route wiring
  lib/                   # cross-cutting helpers (prisma client, env, jwt,
                          # calorie/BMR/TDEE/MET math, date helpers, errors, types)
  middleware/             # requireAuth, centralized error handler, asyncHandler
  features/
    auth/                 # register, login
    users/                # profile CRUD, calorie-budget calculation
    weight/                # weigh-in logging + history
    food/                  # food logging, daily totals vs. budget
    recipes/                # recipe library, suggestions, lower-calorie alternatives
    workouts/                # workout logging (with calorie estimation) + suggestions
    exercises/                # exercise library listing/filtering
    quotes/                    # random / deterministic daily quote
    progress/                   # dashboard summary (weight trend, streaks, etc.)
prisma/
  schema.prisma           # data model
  seed.ts                 # seeds Recipe (30), Exercise (50), Quote (40)
```

## Data model notes

SQLite's Prisma connector doesn't support native enums, so fields that are
conceptually enums (`sex`, `activityLevel`, `goal`, `mealType`, workout
`type`, etc.) are stored as `String` columns and validated at the API
boundary with Zod (see `src/lib/types.ts` for the allowed TypeScript union
types). `WorkoutEntry.exercises` and `Recipe.ingredients`/`tags` are stored
as JSON-encoded strings and parsed/serialized in the route layer — simple
and sufficient for an MVP, with the option to normalize into real tables
later if querying by ingredient/tag needs to get more sophisticated.

## Calorie / calorie-budget logic

- **BMR**: Mifflin-St Jeor equation, using `sex`, `heightCm`, `weightKg`, and
  age derived from `dateOfBirth`.
- **TDEE**: `BMR * activity multiplier` (Sedentary 1.2, Light 1.375, Moderate
  1.55, Active 1.725, Very Active 1.9).
- **Calorie budget**: TDEE adjusted by goal. `LOSE`/`GAIN` apply a daily
  kcal adjustment derived from `goalRateKgPerWeek` (default 0.5 kg/week),
  using a simplified ~7000 kcal-per-kg rule (so 0.5 kg/week ≈ 500 kcal/day).
  The result is clamped to a safe minimum: **1200 kcal for women / 1500 kcal
  for men**.
- **Macros**: grams suggested via a goal-dependent split — 40/30/30
  (protein/carbs/fat) for `LOSE`, 30/40/30 for `MAINTAIN`, 25/45/30 for
  `GAIN`.
- **Workout calorie estimate** (when not provided on log): MET-style formula
  `kcal/min = MET * 3.5 * weightKg / 200`, with MET values per workout type
  (Strength 5, Cardio 8, Mobility 3).

## API endpoints

All routes below (except `/health`, `/api/auth/register`, `/api/auth/login`)
require `Authorization: Bearer <token>`.

### Auth
- `POST /api/auth/register` — `{ email, password, name }` → `{ token, user }`
- `POST /api/auth/login` — `{ email, password }` → `{ token, user }`

### Profile / calorie budget
- `GET /api/users/me` — current profile
- `PUT /api/users/me` — update profile fields (`sex`, `dateOfBirth`,
  `heightCm`, `weightKg`, `activityLevel`, `goal`, `goalRateKgPerWeek`, `name`);
  returns the updated user plus the recalculated calorie budget (or `null`
  if the profile is still incomplete)
- `GET /api/users/me/calorie-budget` — `{ bmr, tdee, calorieBudget, macros }`

### Weight
- `POST /api/weight` — `{ weightKg, loggedAt? }` (also syncs the profile's
  current `weightKg`)
- `GET /api/weight` — full history, ordered by date (for charting)

### Food
- `POST /api/food` — `{ name, calories, protein?, carbs?, fat?, mealType, loggedAt? }`
- `GET /api/food?date=YYYY-MM-DD` — entries for the day + `totalCalories`,
  `calorieBudget`, `remainingCalories`
- `DELETE /api/food/:id`

### Recipes
- `GET /api/recipes` — list all, optionally `?tag=` / `?tags=a,b` filter
- `GET /api/recipes/:id`
- `GET /api/recipes/suggestions?remainingCalories=X&tags=high-protein,quick`
  — recipes that fit the remaining budget, ranked by tag match count then
  closeness to the target calories
- `POST /api/recipes/alternative` — `{ calories, tags: [] }` → recipes with
  fewer calories and similar tags ("swap this for that")
- `GET /api/recipes/:id/alternatives` — same idea, seeded from an existing recipe

### Workouts
- `POST /api/workouts` — `{ name, type, durationMinutes, caloriesBurned?, notes?, exercises?, loggedAt? }`;
  if `caloriesBurned` is omitted it's estimated server-side from duration +
  type + the user's current weight
- `GET /api/workouts?date=YYYY-MM-DD` — entries for the day + `totalCaloriesBurned`
- `DELETE /api/workouts/:id`
- `GET /api/workouts/suggestions?minutes=30&equipment=DUMBBELLS,BODYWEIGHT&goal=STRENGTH`
  — builds a workout from the exercise library that fits the available
  time/equipment/goal

### Exercises (library)
- `GET /api/exercises?equipment=&muscleGroup=` — list/filter

### Quotes
- `GET /api/quotes/random` — random motivational quote
- `GET /api/quotes/today` — same quote all day (deterministic, seeded by date)

### Progress
- `GET /api/progress/summary?days=30` — weight trend, average daily
  calories vs. budget, total workouts, total calories burned, current
  food-logging streak, over the given window

## Deviations from the original spec

- Weight logging (`/api/weight`) lives in its own `features/weight` folder
  rather than being folded into `users` or `progress`, since it has its own
  simple CRUD surface distinct from profile fields.
- Enums (`Sex`, `ActivityLevel`, `Goal`, `MealType`, workout `type`, etc.)
  are modeled as `String` in `prisma/schema.prisma` instead of native Prisma
  enums, because SQLite's Prisma connector does not support enum types.
  Validation is enforced via Zod at the API boundary instead.
- Logging a weigh-in (`POST /api/weight`) also updates the user's profile
  `weightKg`, so BMR/TDEE/calorie-burn estimates stay current without
  requiring a separate profile update.
