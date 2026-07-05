import { httpClient } from './client'
import type { Exercise } from '../types'

export interface ExerciseFilters {
  equipment?: string
  muscleGroup?: string
}

export async function getExercises(filters: ExerciseFilters = {}): Promise<Exercise[]> {
  const { data } = await httpClient.get<Exercise[]>('/exercises', { params: filters })
  return data
}
