import { User } from "@prisma/client";
import { BadRequestError } from "../../lib/errors";
import {
  ageFromDateOfBirth,
  calculateBmr,
  calculateCalorieBudget,
  calculateTdee,
  CalorieBudgetResult,
} from "../../lib/calorie";
import { ActivityLevel, Goal, Sex } from "../../lib/types";

/**
 * Computes BMR/TDEE/calorie budget/macros for a user. Throws if the profile
 * doesn't yet have the fields required for the Mifflin-St Jeor equation.
 *
 * The Sex/ActivityLevel/Goal casts below are safe because these fields are
 * only ever written through the Zod-validated PUT /api/users/me endpoint.
 */
export function computeCalorieBudgetForUser(user: User): CalorieBudgetResult {
  if (!user.sex || !user.heightCm || !user.weightKg || !user.dateOfBirth || !user.activityLevel || !user.goal) {
    throw new BadRequestError(
      "Complete your profile (sex, dateOfBirth, heightCm, weightKg, activityLevel, goal) before calculating a calorie budget"
    );
  }

  const sex = user.sex as Sex;
  const activityLevel = user.activityLevel as ActivityLevel;
  const goal = user.goal as Goal;

  const age = ageFromDateOfBirth(user.dateOfBirth);
  const bmr = calculateBmr({
    sex,
    heightCm: user.heightCm,
    weightKg: user.weightKg,
    age,
  });
  const tdee = calculateTdee(bmr, activityLevel);

  return calculateCalorieBudget({
    bmr,
    tdee,
    goal,
    goalRateKgPerWeek: user.goalRateKgPerWeek,
    sex,
  });
}
