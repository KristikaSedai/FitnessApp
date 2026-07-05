import { z } from "zod";

export const listExercisesQuerySchema = z.object({
  equipment: z.string().optional(),
  muscleGroup: z.string().optional(),
});
