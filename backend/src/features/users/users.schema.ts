import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().min(1).optional(),
  sex: z.enum(["MALE", "FEMALE"]).optional(),
  dateOfBirth: z.coerce.date().optional(),
  heightCm: z.number().positive().optional(),
  weightKg: z.number().positive().optional(),
  activityLevel: z
    .enum(["SEDENTARY", "LIGHT", "MODERATE", "ACTIVE", "VERY_ACTIVE"])
    .optional(),
  goal: z.enum(["LOSE", "MAINTAIN", "GAIN"]).optional(),
  goalRateKgPerWeek: z.number().min(0).max(1.5).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
