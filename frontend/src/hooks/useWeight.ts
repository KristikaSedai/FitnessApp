import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { weightApi } from '../api'
import { useAuth } from '../context/AuthContext'
import type { CreateWeightPayload } from '../types'

export const weightKeys = {
  history: ['weight', 'history'] as const,
}

export function useWeightHistory() {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: weightKeys.history,
    queryFn: weightApi.getWeightHistory,
    enabled: isAuthenticated,
  })
}

export function useCreateWeightEntry() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateWeightPayload) => weightApi.createWeightEntry(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: weightKeys.history })
      queryClient.invalidateQueries({ queryKey: ['progress'] })
    },
  })
}
