import { useQuery } from '@tanstack/react-query'
import { exercisesApi } from '../api'
import type { ExerciseFilters } from '../api/exercises'
import { useAuth } from '../context/AuthContext'

export function useExercises(filters: ExerciseFilters = {}) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: ['exercises', filters],
    queryFn: () => exercisesApi.getExercises(filters),
    enabled: isAuthenticated,
  })
}
