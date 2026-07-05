import { z } from "zod";

export const logWeightSchema = z.object({
  weightKg: z.number().positive(),
  loggedAt: z.coerce.date().optional(),
});

export type LogWeightInput = z.infer<typeof logWeightSchema>;
