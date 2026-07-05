import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../middleware/asyncHandler";
import { NotFoundError } from "../../lib/errors";

const router = Router();

router.use(requireAuth);

router.get(
  "/random",
  asyncHandler(async (_req, res) => {
    const count = await prisma.quote.count();
    if (count === 0) throw new NotFoundError("No quotes available");

    const skip = Math.floor(Math.random() * count);
    const [quote] = await prisma.quote.findMany({ skip, take: 1 });
    res.json(quote);
  })
);

router.get(
  "/today",
  asyncHandler(async (_req, res) => {
    const count = await prisma.quote.count();
    if (count === 0) throw new NotFoundError("No quotes available");

    // Deterministic per-day: hash today's date into an index so everyone
    // (and repeated calls) get the same quote all day.
    const todayKey = new Date().toISOString().slice(0, 10);
    let seed = 0;
    for (const char of todayKey) {
      seed = (seed * 31 + char.charCodeAt(0)) % 1_000_000_007;
    }
    const index = seed % count;

    const [quote] = await prisma.quote.findMany({ skip: index, take: 1 });
    res.json(quote);
  })
);

export default router;
