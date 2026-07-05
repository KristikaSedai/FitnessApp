// ---------------------------------------------------------------------------
// Shared domain types mirroring the backend API contract.
// ---------------------------------------------------------------------------

export type Sex = 'MALE' | 'FEMALE'

export type ActivityLevel =
  | 'SEDENTARY'
  | 'LIGHT'
  | 'MODERATE'
  | 'ACTIVE'
  | 'VERY_ACTIVE'

export type Goal = 'LOSE' | 'MAINTAIN' | 'GAIN'

export type MealType = 'BREAKFAST' | 'LUNCH' | 'DINNER' | 'SNACK'

export type Equipment =
  | 'BODYWEIGHT'
  | 'DUMBBELLS'
  | 'BARBELL'
  | 'KETTLEBELL'
  | 'RESISTANCE_BAND'
  | 'GYM_MACHINE'

export type WorkoutType = 'STRENGTH' | 'CARDIO' | 'MOBILITY'

export type WorkoutGoal = WorkoutType

// --- Auth ------------------------------------------------------------------

export interface User {
  id: string
  email: string
  name: string
  sex?: Sex | null
  dateOfBirth?: string | null
  heightCm?: number | null
  weightKg?: number | null
  activityLevel?: ActivityLevel | null
  goal?: Goal | null
  goalRateKgPerWeek?: number | null
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  email: string
  password: string
  name: string
}

// --- User profile ------------------------------------------------------------

export interface UpdateUserPayload {
  name?: string
  sex?: Sex
  dateOfBirth?: string
  heightCm?: number
  weightKg?: number
  activityLevel?: ActivityLevel
  goal?: Goal
  goalRateKgPerWeek?: number
}

export interface Macros {
  proteinG: number
  carbsG: number
  fatG: number
}

export interface CalorieBudget {
  bmr: number
  tdee: number
  calorieBudget: number
  macros: Macros
}

export interface UpdateUserResponse {
  user: User
  calorieBudget: CalorieBudget | null
}

// --- Weight ------------------------------------------------------------------

export interface WeightEntry {
  id: string
  weightKg: number
  loggedAt: string
}

export interface CreateWeightPayload {
  weightKg: number
  loggedAt: string
}

// --- Food ----------------------------------------------------------------------

export interface FoodEntry {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  mealType: MealType
  loggedAt: string
}

export interface CreateFoodPayload {
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  mealType: MealType
  loggedAt: string
}

export interface FoodTotals {
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface FoodDayResponse {
  date: string
  entries: FoodEntry[]
  totals: FoodTotals
  remaining: number | null
  calorieBudget: number | null
}

// --- Recipes -----------------------------------------------------------------

export interface Recipe {
  id: string
  name: string
  description?: string
  calories: number
  protein: number
  carbs: number
  fat: number
  tags: string[]
  ingredients: string[]
  instructions: string[]
  imageUrl?: string
}

export interface RecipeAlternative {
  id: string
  name: string
  calories: number
  caloriesSaved: number
}

// --- Workouts ------------------------------------------------------------------

export interface Workout {
  id: string
  name: string
  type: WorkoutType
  durationMinutes: number
  caloriesBurned?: number | null
  notes?: string | null
  loggedAt: string
}

export interface WorkoutDayResponse {
  date: string
  entries: Workout[]
  totalCaloriesBurned: number
}

export interface CreateWorkoutPayload {
  name: string
  type: WorkoutType
  durationMinutes: number
  caloriesBurned?: number
  notes?: string
  loggedAt: string
}

export interface SuggestedWorkoutExercise {
  exerciseId: string
  name: string
  muscleGroup: string
  equipment: Equipment
  estimatedMinutes: number
  sets?: number
  reps?: number
  estimatedCaloriesBurned: number
}

export interface SuggestedWorkoutPlan {
  totalMinutes: number
  estimatedCaloriesBurned: number
  exercises: SuggestedWorkoutExercise[]
}

// --- Exercises -----------------------------------------------------------------

export interface Exercise {
  id: string
  name: string
  equipment: Equipment
  muscleGroup: string
  description?: string
}

// --- Quotes ------------------------------------------------------------------

export interface Quote {
  text: string
  author: string
}

// --- Progress ------------------------------------------------------------------

export interface WeightTrendPoint {
  date: string
  weightKg: number
}

export interface CaloriesVsBudgetPoint {
  date: string
  calories: number
  budget: number
}

export interface ProgressSummary {
  windowDays: number
  weightTrend: WeightTrendPoint[]
  avgCaloriesVsBudget: CaloriesVsBudgetPoint[]
  averageDailyCalories: number
  calorieBudget: number | null
  totalWorkouts: number
  totalCaloriesBurned: number
  streakDays: number
}

// --- Generic API error shape -------------------------------------------------

export interface ApiErrorPayload {
  message: string
  errors?: Record<string, string[]>
}
