import { Router } from "express";
import { prisma } from "../../lib/prisma";
import { requireAuth } from "../../middleware/auth";
import { asyncHandler } from "../../middleware/asyncHandler";
import { toDateKey } from "../../lib/date";
import { summaryQuerySchema } from "./progress.schema";
import { computeCalorieBudgetForUser } from "../users/users.service";

const router = Router();

router.use(requireAuth);

function computeStreak(dateKeys: Set<string>): number {
  const today = new Date();
  const todayKey = toDateKey(today);
  const yesterday = new Date(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  const yesterdayKey = toDateKey(yesterday);

  // A streak only "counts" if the user logged today or yesterday (otherwise
  // it's already broken and there's nothing consecutive to report).
  let cursor: Date;
  if (dateKeys.has(todayKey)) {
    cursor = today;
  } else if (dateKeys.has(yesterdayKey)) {
    cursor = yesterday;
  } else {
    return 0;
  }

  let streak = 0;
  while (dateKeys.has(toDateKey(cursor))) {
    streak++;
    cursor = new Date(cursor);
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

router.get(
  "/summary",
  asyncHandler(async (req, res) => {
    const { days } = summaryQuerySchema.parse(req.query);
    const userId = req.userId as string;

    const windowStart = new Date();
    windowStart.setUTCDate(windowStart.getUTCDate() - (days - 1));
    windowStart.setUTCHours(0, 0, 0, 0);

    const [weightLogs, foodEntries, workoutEntries, user] = await Promise.all([
      prisma.weightLog.findMany({
        where: { userId, loggedAt: { gte: windowStart } },
        orderBy: { loggedAt: "asc" },
      }),
      prisma.foodEntry.findMany({
        where: { userId, loggedAt: { gte: windowStart } },
      }),
      prisma.workoutEntry.findMany({
        where: { userId, loggedAt: { gte: windowStart } },
      }),
      prisma.user.findUnique({ where: { id: userId } }),
    ]);

    const weightTrend = weightLogs.map((w) => ({ date: toDateKey(w.loggedAt), weightKg: w.weightKg }));

    const totalCalories = foodEntries.reduce((sum, e) => sum + e.calories, 0);
    const averageDailyCalories = foodEntries.length > 0 ? Math.round(totalCalories / days) : 0;

    let calorieBudget: number | null = null;
    if (user) {
      try {
        calorieBudget = computeCalorieBudgetForUser(user).calorieBudget;
      } catch {
        calorieBudget = null;
      }
    }

    // Per-day calories-vs-budget series for the progress chart: one point per
    // day in the window (0 kcal for days with no logged food).
    const caloriesByDay = new Map<string, number>();
    for (const entry of foodEntries) {
      const key = toDateKey(entry.loggedAt);
      caloriesByDay.set(key, (caloriesByDay.get(key) ?? 0) + entry.calories);
    }
    const avgCaloriesVsBudget: { date: string; calories: number; budget: number }[] = [];
    if (calorieBudget !== null) {
      for (let i = days - 1; i >= 0; i--) {
        const day = new Date();
        day.setUTCDate(day.getUTCDate() - i);
        const key = toDateKey(day);
        avgCaloriesVsBudget.push({
          date: key,
          calories: Math.round(caloriesByDay.get(key) ?? 0),
          budget: calorieBudget,
        });
      }
    }

    const totalWorkouts = workoutEntries.length;
    const totalCaloriesBurned = workoutEntries.reduce((sum, w) => sum + (w.caloriesBurned ?? 0), 0);

    // Streak looks across all-time food logs (not just the window) since a
    // streak can extend further back than the requested window.
    const allFoodEntries = await prisma.foodEntry.findMany({ where: { userId } });
    const dateKeys = new Set(allFoodEntries.map((e) => toDateKey(e.loggedAt)));
    const streakDays = computeStreak(dateKeys);

    res.json({
      windowDays: days,
      weightTrend,
      avgCaloriesVsBudget,
      averageDailyCalories,
      calorieBudget,
      totalWorkouts,
      totalCaloriesBurned,
      streakDays,
    });
  })
);

export default router;
