import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../middleware/asyncHandler";
import { logWeightSchema } from "./weight.schema";

const router = Router();

router.use(requireAuth);

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const input = logWeightSchema.parse(req.body);
    const userId = req.userId as string;

    const [log] = await prisma.$transaction([
      prisma.weightLog.create({
        data: {
          userId,
          weightKg: input.weightKg,
          ...(input.loggedAt ? { loggedAt: input.loggedAt } : {}),
        },
      }),
      // Keep the profile's current weight in sync with the latest weigh-in
      // so BMR/TDEE calculations stay accurate.
      prisma.user.update({
        where: { id: userId },
        data: { weightKg: input.weightKg },
      }),
    ]);

    res.status(201).json(log);
  })
);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const logs = await prisma.weightLog.findMany({
      where: { userId: req.userId },
      orderBy: { loggedAt: "asc" },
    });
    res.json(logs);
  })
);

export default router;
