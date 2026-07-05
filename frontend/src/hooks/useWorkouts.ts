import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { workoutsApi } from '../api'
import type { WorkoutSuggestionParams } from '../api/workouts'
import { useAuth } from '../context/AuthContext'
import type { CreateWorkoutPayload } from '../types'

export const workoutKeys = {
  byDate: (date: string) => ['workouts', date] as const,
  suggestions: (params: WorkoutSuggestionParams) => ['workouts', 'suggestions', params] as const,
}

export function useWorkoutsForDate(date: string) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: workoutKeys.byDate(date),
    queryFn: () => workoutsApi.getWorkoutsForDate(date),
    enabled: isAuthenticated && Boolean(date),
  })
}

export function useCreateWorkout(date: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateWorkoutPayload) => workoutsApi.createWorkout(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workoutKeys.byDate(date) })
      queryClient.invalidateQueries({ queryKey: ['progress'] })
    },
  })
}

export function useDeleteWorkout(date: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => workoutsApi.deleteWorkout(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workoutKeys.byDate(date) })
      queryClient.invalidateQueries({ queryKey: ['progress'] })
    },
  })
}

export function useWorkoutSuggestions(params: WorkoutSuggestionParams | null) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: workoutKeys.suggestions(
      params ?? { minutes: 0, equipment: [], goal: '' },
    ),
    queryFn: () => workoutsApi.getWorkoutSuggestions(params as WorkoutSuggestionParams),
    enabled: isAuthenticated && params !== null,
  })
}
