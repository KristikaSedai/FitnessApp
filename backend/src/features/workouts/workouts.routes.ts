import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../middleware/asyncHandler";
import { NotFoundError, BadRequestError } from "../../lib/errors";
import { dayBoundaries } from "../../lib/date";
import { estimateWorkoutCalories } from "../../lib/calorie";
import { createWorkoutSchema, dateQuerySchema, suggestionsQuerySchema } from "./workouts.schema";
import { buildWorkoutSuggestion } from "./workouts.service";

const router = Router();

router.use(requireAuth);

router.get(
  "/suggestions",
  asyncHandler(async (req, res) => {
    const { minutes, equipment, goal } = suggestionsQuerySchema.parse(req.query);
    const equipmentList = equipment
      ? equipment.split(",").map((e) => e.trim().toUpperCase()).filter(Boolean)
      : [];

    const exercises = await prisma.exercise.findMany();
    const suggestion = buildWorkoutSuggestion(exercises, minutes, equipmentList, goal);
    res.json(suggestion);
  })
);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const input = createWorkoutSchema.parse(req.body);

    let caloriesBurned = input.caloriesBurned;
    if (caloriesBurned === undefined) {
      const user = await prisma.user.findUnique({ where: { id: req.userId } });
      if (!user?.weightKg) {
        throw new BadRequestError(
          "caloriesBurned was not provided and your profile has no weightKg to estimate it from"
        );
      }
      caloriesBurned = estimateWorkoutCalories(input.type, input.durationMinutes, user.weightKg);
    }

    const entry = await prisma.workoutEntry.create({
      data: {
        userId: req.userId as string,
        name: input.name,
        type: input.type,
        durationMinutes: input.durationMinutes,
        caloriesBurned,
        notes: input.notes,
        exercises: input.exercises ? JSON.stringify(input.exercises) : undefined,
        ...(input.loggedAt ? { loggedAt: input.loggedAt } : {}),
      },
    });

    res.status(201).json({
      ...entry,
      exercises: entry.exercises ? JSON.parse(entry.exercises) : [],
    });
  })
);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { date } = dateQuerySchema.parse(req.query);
    const { start, end } = dayBoundaries(date);

    const entries = await prisma.workoutEntry.findMany({
      where: { userId: req.userId, loggedAt: { gte: start, lt: end } },
      orderBy: { loggedAt: "asc" },
    });

    const serialized = entries.map((e) => ({
      ...e,
      exercises: e.exercises ? JSON.parse(e.exercises) : [],
    }));

    const totalCaloriesBurned = entries.reduce((sum, e) => sum + (e.caloriesBurned ?? 0), 0);

    res.json({ date: date ?? new Date().toISOString().slice(0, 10), entries: serialized, totalCaloriesBurned });
  })
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    const entry = await prisma.workoutEntry.findUnique({ where: { id: req.params.id } });
    if (!entry || entry.userId !== req.userId) {
      throw new NotFoundError("Workout entry not found");
    }
    await prisma.workoutEntry.delete({ where: { id: req.params.id } });
    res.status(204).send();
  })
);

export default router;
