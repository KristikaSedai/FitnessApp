import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../middleware/asyncHandler";
import { NotFoundError } from "../../lib/errors";
import { dayBoundaries } from "../../lib/date";
import { createFoodEntrySchema, dateQuerySchema } from "./food.schema";
import { computeCalorieBudgetForUser } from "../users/users.service";

const router = Router();

router.use(requireAuth);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const input = createFoodEntrySchema.parse(req.body);
    const entry = await prisma.foodEntry.create({
      data: { ...input, userId: req.userId as string },
    });
    res.status(201).json(entry);
  })
);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { date } = dateQuerySchema.parse(req.query);
    const { start, end } = dayBoundaries(date);

    const entries = await prisma.foodEntry.findMany({
      where: { userId: req.userId, loggedAt: { gte: start, lt: end } },
      orderBy: { loggedAt: "asc" },
    });

    const totals = entries.reduce(
      (sum, e) => ({
        calories: sum.calories + e.calories,
        protein: sum.protein + (e.protein ?? 0),
        carbs: sum.carbs + (e.carbs ?? 0),
        fat: sum.fat + (e.fat ?? 0),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );

    let calorieBudget: number | null = null;
    let remaining: number | null = null;
    try {
      const user = await prisma.user.findUnique({ where: { id: req.userId } });
      if (user) {
        const result = computeCalorieBudgetForUser(user);
        calorieBudget = result.calorieBudget;
        remaining = result.calorieBudget - totals.calories;
      }
    } catch {
      // Profile incomplete; return totals without a budget comparison.
    }

    res.json({ date: date ?? new Date().toISOString().slice(0, 10), entries, totals, remaining, calorieBudget });
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const entry = await prisma.foodEntry.findUnique({ where: { id: req.params.id } });
    if (!entry || entry.userId !== req.userId) {
      throw new NotFoundError("Food entry not found");
    }
    await prisma.foodEntry.delete({ where: { id: req.params.id } });
    res.status(204).send();
  })
);

export default router;
