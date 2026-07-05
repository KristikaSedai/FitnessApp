import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../middleware/asyncHandler";
import { listExercisesQuerySchema } from "./exercises.schema";

const router = Router();

router.use(requireAuth);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { equipment, muscleGroup } = listExercisesQuerySchema.parse(req.query);

    // SQLite's Prisma connector doesn't support the `insensitive` query mode,
    // so case-insensitive filtering is done in-memory (the exercise library
    // is small, so this is cheap).
    const exercises = await prisma.exercise.findMany({ orderBy: { name: "asc" } });

    const filtered = exercises.filter((e) => {
      if (equipment && e.equipment.toLowerCase() !== equipment.toLowerCase()) return false;
      if (muscleGroup && e.muscleGroup.toLowerCase() !== muscleGroup.toLowerCase()) return false;
      return true;
    });

    res.json(filtered);
  })
);

export default router;
