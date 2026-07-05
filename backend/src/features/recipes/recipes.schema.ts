import { z } from "zod";

export const listRecipesQuerySchema = z.object({
  tag: z.string().optional(),
  tags: z.string().optional(),
});

export const suggestionsQuerySchema = z.object({
  remainingCalories: z.coerce.number().positive().optional(),
  tags: z.string().optional(),
});

export const alternativeBodySchema = z.object({
  calories: z.number().positive(),
  tags: z.array(z.string()).optional().default([]),
});

export type SuggestionsQuery = z.infer<typeof suggestionsQuerySchema>;
