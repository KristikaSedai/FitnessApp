// SQLite (via Prisma) doesn't support native enums, so these fields are
// stored as plain strings in the database and validated by Zod at the API
// boundary. These TypeScript union types give the same safety in app code.
export type Sex = "MALE" | "FEMALE";
export type ActivityLevel = "SEDENTARY" | "LIGHT" | "MODERATE" | "ACTIVE" | "VERY_ACTIVE";
export type Goal = "LOSE" | "MAINTAIN" | "GAIN";
export type MealType = "BREAKFAST" | "LUNCH" | "DINNER" | "SNACK";
export type WorkoutType = "STRENGTH" | "CARDIO" | "MOBILITY";
