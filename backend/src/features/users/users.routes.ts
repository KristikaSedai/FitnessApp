import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../middleware/asyncHandler";
import { NotFoundError } from "../../lib/errors";
import { updateProfileSchema } from "./users.schema";
import { computeCalorieBudgetForUser } from "./users.service";

const router = Router();

router.use(requireAuth);

function serializeUser(user: NonNullable<Awaited<ReturnType<typeof prisma.user.findUnique>>>) {
  const { passwordHash, ...rest } = user;
  return rest;
}

router.get(
  "/me",
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) throw new NotFoundError("User not found");
    res.json(serializeUser(user));
  })
);

router.put(
  "/me",
  asyncHandler(async (req, res) => {
    const input = updateProfileSchema.parse(req.body);

    const user = await prisma.user.update({
      where: { id: req.userId },
      data: input,
    });

    let calorieBudget = null;
    try {
      calorieBudget = computeCalorieBudgetForUser(user);
    } catch {
      // Profile is still incomplete; omit calorie budget rather than failing the update.
      calorieBudget = null;
    }

    res.json({ user: serializeUser(user), calorieBudget });
  })
);

router.get(
  "/me/calorie-budget",
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) throw new NotFoundError("User not found");

    const result = computeCalorieBudgetForUser(user);
    res.json(result);
  })
);

export default router;
