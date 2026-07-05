import { ActivityLevel, Goal, Sex, WorkoutType } from "./types";

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  SEDENTARY: 1.2,
  LIGHT: 1.375,
  MODERATE: 1.55,
  ACTIVE: 1.725,
  VERY_ACTIVE: 1.9,
};

// Simplified "7000 kcal per kg of body weight" rule of thumb (close to the
// commonly used 7700 kcal/kg figure, but rounds to the ~500kcal/0.5kg/week
// guidance from product spec) expressed as a daily kcal adjustment per
// kg/week of target rate.
const KCAL_PER_KG_PER_WEEK = 7000;

const MIN_CALORIES: Record<Sex, number> = {
  FEMALE: 1200,
  MALE: 1500,
};

const DEFAULT_GOAL_RATE_KG_PER_WEEK = 0.5;

export interface BmrInput {
  sex: Sex;
  heightCm: number;
  weightKg: number;
  age: number;
}

/** Mifflin-St Jeor equation. */
export function calculateBmr({ sex, heightCm, weightKg, age }: BmrInput): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === "MALE" ? base + 5 : base - 161;
}

export function calculateTdee(bmr: number, activityLevel: ActivityLevel): number {
  return bmr * ACTIVITY_MULTIPLIERS[activityLevel];
}

export interface CalorieBudgetInput {
  bmr: number;
  tdee: number;
  goal: Goal;
  goalRateKgPerWeek: number | null | undefined;
  sex: Sex;
}

export interface Macros {
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface CalorieBudgetResult {
  bmr: number;
  tdee: number;
  calorieBudget: number;
  macros: Macros;
}

function macroSplitForGoal(goal: Goal): { protein: number; carbs: number; fat: number } {
  switch (goal) {
    case "LOSE":
      return { protein: 0.4, carbs: 0.3, fat: 0.3 };
    case "GAIN":
      return { protein: 0.25, carbs: 0.45, fat: 0.3 };
    case "MAINTAIN":
    default:
      return { protein: 0.3, carbs: 0.4, fat: 0.3 };
  }
}

export function calculateCalorieBudget({
  bmr,
  tdee,
  goal,
  goalRateKgPerWeek,
  sex,
}: CalorieBudgetInput): CalorieBudgetResult {
  const rate = goalRateKgPerWeek ?? (goal === "MAINTAIN" ? 0 : DEFAULT_GOAL_RATE_KG_PER_WEEK);
  const dailyAdjustment = (rate * KCAL_PER_KG_PER_WEEK) / 7;

  let calorieBudget: number;
  if (goal === "LOSE") {
    calorieBudget = tdee - dailyAdjustment;
  } else if (goal === "GAIN") {
    calorieBudget = tdee + dailyAdjustment;
  } else {
    calorieBudget = tdee;
  }

  const minCalories = MIN_CALORIES[sex];
  calorieBudget = Math.max(calorieBudget, minCalories);
  calorieBudget = Math.round(calorieBudget);

  const split = macroSplitForGoal(goal);
  const macros: Macros = {
    proteinG: Math.round((calorieBudget * split.protein) / 4),
    carbsG: Math.round((calorieBudget * split.carbs) / 4),
    fatG: Math.round((calorieBudget * split.fat) / 9),
  };

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    calorieBudget,
    macros,
  };
}

export function ageFromDateOfBirth(dateOfBirth: Date): number {
  const now = new Date();
  let age = now.getFullYear() - dateOfBirth.getFullYear();
  const monthDiff = now.getMonth() - dateOfBirth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < dateOfBirth.getDate())) {
    age--;
  }
  return age;
}

// MET (metabolic equivalent) style values used when a workout entry doesn't
// specify its own calorie burn. Kept intentionally simple per workout type.
const MET_VALUES: Record<WorkoutType, number> = {
  STRENGTH: 5,
  CARDIO: 8,
  MOBILITY: 3,
};

/** kcal = MET * 3.5 * weightKg / 200 * minutes (standard ACSM formula). */
export function estimateWorkoutCalories(
  type: WorkoutType,
  durationMinutes: number,
  weightKg: number
): number {
  const met = MET_VALUES[type];
  const kcalPerMinute = (met * 3.5 * weightKg) / 200;
  return Math.round(kcalPerMinute * durationMinutes);
}
