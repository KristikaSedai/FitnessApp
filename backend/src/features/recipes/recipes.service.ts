import { Recipe } from "@prisma/client";

export interface SerializedRecipe extends Omit<Recipe, "ingredients" | "tags" | "instructions"> {
  ingredients: string[];
  tags: string[];
  instructions: string[];
}

// The `instructions` column stores a short prose paragraph (one or more
// sentences); split it into discrete steps for the UI's numbered step list.
function splitInstructionsIntoSteps(instructions: string): string[] {
  return instructions
    .split(/(?<=[.!?])\s+/)
    .map((step) => step.trim())
    .filter(Boolean);
}

export function serializeRecipe(recipe: Recipe): SerializedRecipe {
  return {
    ...recipe,
    ingredients: JSON.parse(recipe.ingredients) as string[],
    tags: JSON.parse(recipe.tags) as string[],
    instructions: splitInstructionsIntoSteps(recipe.instructions),
  };
}

export function parseTagsParam(tags?: string): string[] {
  if (!tags) return [];
  return tags
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
}

export function countMatchingTags(recipeTags: string[], wantedTags: string[]): number {
  if (wantedTags.length === 0) return 0;
  const lowerRecipeTags = recipeTags.map((t) => t.toLowerCase());
  return wantedTags.filter((t) => lowerRecipeTags.includes(t)).length;
}

/**
 * Ranks recipes for the "suggestions" and "alternatives" endpoints:
 * prefer more matching tags first, then the closest calories to (but not
 * exceeding) the target, falling back to whichever is closest overall.
 */
export function rankRecipes(
  recipes: SerializedRecipe[],
  targetCalories: number | undefined,
  wantedTags: string[]
): SerializedRecipe[] {
  return [...recipes].sort((a, b) => {
    const aTagMatches = countMatchingTags(a.tags, wantedTags);
    const bTagMatches = countMatchingTags(b.tags, wantedTags);
    if (aTagMatches !== bTagMatches) return bTagMatches - aTagMatches;

    if (targetCalories !== undefined) {
      const aDiff = Math.abs(targetCalories - a.calories);
      const bDiff = Math.abs(targetCalories - b.calories);
      if (aDiff !== bDiff) return aDiff - bDiff;
    }

    return b.calories - a.calories;
  });
}
