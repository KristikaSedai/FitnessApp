import { z } from "zod";

const exerciseLogSchema = z.object({
  name: z.string(),
  sets: z.number().int().positive().optional(),
  reps: z.number().int().positive().optional(),
  weightKg: z.number().nonnegative().optional(),
});

export const createWorkoutSchema = z.object({
  name: z.string().min(1),
  type: z.enum(["STRENGTH", "CARDIO", "MOBILITY"]),
  durationMinutes: z.number().int().positive(),
  caloriesBurned: z.number().nonnegative().optional(),
  notes: z.string().optional(),
  exercises: z.array(exerciseLogSchema).optional(),
  loggedAt: z.coerce.date().optional(),
});

export const dateQuerySchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "date must be in YYYY-MM-DD format")
    .optional(),
});

export const suggestionsQuerySchema = z.object({
  minutes: z.coerce.number().int().positive().default(30),
  equipment: z.string().optional(),
  goal: z.enum(["STRENGTH", "CARDIO", "MOBILITY"]).optional(),
});

export type CreateWorkoutInput = z.infer<typeof createWorkoutSchema>;
