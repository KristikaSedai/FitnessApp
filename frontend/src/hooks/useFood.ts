import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { foodApi } from '../api'
import { useAuth } from '../context/AuthContext'
import type { CreateFoodPayload } from '../types'

export const foodKeys = {
  byDate: (date: string) => ['food', date] as const,
}

export function useFoodForDate(date: string) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: foodKeys.byDate(date),
    queryFn: () => foodApi.getFoodForDate(date),
    enabled: isAuthenticated && Boolean(date),
  })
}

export function useCreateFoodEntry(date: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateFoodPayload) => foodApi.createFoodEntry(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.byDate(date) })
      queryClient.invalidateQueries({ queryKey: ['progress'] })
    },
  })
}

export function useDeleteFoodEntry(date: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => foodApi.deleteFoodEntry(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.byDate(date) })
      queryClient.invalidateQueries({ queryKey: ['progress'] })
    },
  })
}
