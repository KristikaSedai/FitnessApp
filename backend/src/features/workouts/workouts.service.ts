import { Exercise } from "@prisma/client";

const BODYWEIGHT_EQUIPMENT = new Set(["NONE", "BODYWEIGHT"]);
const CARDIO_MUSCLE_GROUPS = new Set(["Cardio"]);
const MOBILITY_MUSCLE_GROUPS = new Set(["Mobility"]);

export interface SuggestedExercise {
  exerciseId: string;
  name: string;
  muscleGroup: string;
  equipment: string;
  estimatedMinutes: number;
  sets?: number;
  reps?: number;
  estimatedCaloriesBurned: number;
}

export interface WorkoutSuggestion {
  totalMinutes: number;
  estimatedCaloriesBurned: number;
  exercises: SuggestedExercise[];
}

function matchesEquipment(exercise: Exercise, allowed: string[]): boolean {
  if (allowed.length === 0) return true;
  if (BODYWEIGHT_EQUIPMENT.has(exercise.equipment)) return true;
  return allowed.includes(exercise.equipment);
}

function matchesGoal(exercise: Exercise, goal?: string): boolean {
  if (!goal) return true;
  if (goal === "CARDIO") return CARDIO_MUSCLE_GROUPS.has(exercise.muscleGroup);
  if (goal === "MOBILITY") return MOBILITY_MUSCLE_GROUPS.has(exercise.muscleGroup);
  // STRENGTH: anything that isn't a dedicated cardio/mobility movement
  return (
    !CARDIO_MUSCLE_GROUPS.has(exercise.muscleGroup) && !MOBILITY_MUSCLE_GROUPS.has(exercise.muscleGroup)
  );
}

// Simple seeded shuffle so results have variety across calls without needing
// true randomness guarantees.
function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildWorkoutSuggestion(
  exercises: Exercise[],
  minutes: number,
  equipment: string[],
  goal?: string
): WorkoutSuggestion {
  const eligible = shuffle(
    exercises.filter((e) => matchesEquipment(e, equipment) && matchesGoal(e, goal))
  );

  const isTimedGoal = goal === "CARDIO" || goal === "MOBILITY";
  const minutesPerExercise = isTimedGoal ? 8 : 5; // ~5 min covers 3 sets + rest for strength work

  const selected: SuggestedExercise[] = [];
  let remaining = minutes;

  for (const exercise of eligible) {
    if (remaining < Math.min(minutesPerExercise, 5)) break;
    const estimatedMinutes = Math.min(minutesPerExercise, remaining);

    selected.push({
      exerciseId: exercise.id,
      name: exercise.name,
      muscleGroup: exercise.muscleGroup,
      equipment: exercise.equipment,
      estimatedMinutes,
      ...(isTimedGoal ? {} : { sets: 3, reps: 10 }),
      estimatedCaloriesBurned: Math.round(exercise.estimatedCaloriesPerMinute * estimatedMinutes),
    });

    remaining -= estimatedMinutes;
    if (remaining <= 0) break;
  }

  const totalMinutes = selected.reduce((sum, e) => sum + e.estimatedMinutes, 0);
  const estimatedCaloriesBurned = selected.reduce((sum, e) => sum + e.estimatedCaloriesBurned, 0);

  return { totalMinutes, estimatedCaloriesBurned, exercises: selected };
}
