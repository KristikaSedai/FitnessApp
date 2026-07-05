import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../middleware/asyncHandler";
import { NotFoundError } from "../../lib/errors";
import {
  alternativeBodySchema,
  listRecipesQuerySchema,
  suggestionsQuerySchema,
} from "./recipes.schema";
import { parseTagsParam, rankRecipes, serializeRecipe } from "./recipes.service";

const router = Router();

router.use(requireAuth);

// IMPORTANT: specific routes (/suggestions) must be registered before the
// generic /:id route or Express will treat "suggestions" as an id.
router.get(
  "/suggestions",
  asyncHandler(async (req, res) => {
    const { remainingCalories, tags } = suggestionsQuerySchema.parse(req.query);
    const wantedTags = parseTagsParam(tags);

    const recipes = await prisma.recipe.findMany();
    let serialized = recipes.map(serializeRecipe);

    if (remainingCalories !== undefined) {
      serialized = serialized.filter((r) => r.calories <= remainingCalories);
    }

    const ranked = rankRecipes(serialized, remainingCalories, wantedTags);
    res.json(ranked);
  })
);

router.post(
  "/alternative",
  asyncHandler(async (req, res) => {
    const { calories, tags } = alternativeBodySchema.parse(req.body);

    const recipes = await prisma.recipe.findMany();
    const serialized = recipes.map(serializeRecipe).filter((r) => r.calories < calories);

    const ranked = rankRecipes(serialized, calories, tags.map((t) => t.toLowerCase()));
    res.json(
      ranked.map((r) => ({ id: r.id, name: r.name, calories: r.calories, caloriesSaved: calories - r.calories }))
    );
  })
);

router.get(
  "/:id/alternatives",
  asyncHandler(async (req, res) => {
    const recipe = await prisma.recipe.findUnique({ where: { id: req.params.id } });
    if (!recipe) throw new NotFoundError("Recipe not found");
    const target = serializeRecipe(recipe);

    const recipes = await prisma.recipe.findMany();
    const serialized = recipes
      .map(serializeRecipe)
      .filter((r) => r.id !== target.id && r.calories < target.calories);

    const ranked = rankRecipes(serialized, target.calories, target.tags);
    res.json(
      ranked.map((r) => ({
        id: r.id,
        name: r.name,
        calories: r.calories,
        caloriesSaved: target.calories - r.calories,
      }))
    );
  })
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const recipe = await prisma.recipe.findUnique({ where: { id: req.params.id } });
    if (!recipe) throw new NotFoundError("Recipe not found");
    res.json(serializeRecipe(recipe));
  })
);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { tag, tags } = listRecipesQuerySchema.parse(req.query);
    const wantedTags = parseTagsParam(tags ?? tag);

    const recipes = await prisma.recipe.findMany();
    let serialized = recipes.map(serializeRecipe);

    if (wantedTags.length > 0) {
      serialized = serialized.filter((r) =>
        wantedTags.some((t) => r.tags.map((rt) => rt.toLowerCase()).includes(t))
      );
    }

    res.json(serialized);
  })
);

export default router;
