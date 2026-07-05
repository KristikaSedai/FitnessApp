import { httpClient } from './client'
import type { CreateWorkoutPayload, SuggestedWorkoutPlan, Workout, WorkoutDayResponse } from '../types'

export async function getWorkoutsForDate(date: string): Promise<WorkoutDayResponse> {
  const { data } = await httpClient.get<WorkoutDayResponse>('/workouts', { params: { date } })
  return data
}

export async function createWorkout(payload: CreateWorkoutPayload): Promise<Workout> {
  const { data } = await httpClient.post<Workout>('/workouts', payload)
  return data
}

export async function deleteWorkout(id: string): Promise<void> {
  await httpClient.delete(`/workouts/${id}`)
}

export interface WorkoutSuggestionParams {
  minutes: number
  equipment: string[]
  goal: string
}

export async function getWorkoutSuggestions(
  params: WorkoutSuggestionParams,
): Promise<SuggestedWorkoutPlan> {
  const { data } = await httpClient.get<SuggestedWorkoutPlan>('/workouts/suggestions', {
    params: {
      minutes: params.minutes,
      equipment: params.equipment.join(','),
      goal: params.goal,
    },
  })
  return data
}
