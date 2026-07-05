import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { usersApi } from '../api'
import { useAuth } from '../context/AuthContext'
import type { UpdateUserPayload } from '../types'

export const userKeys = {
  me: ['user', 'me'] as const,
  calorieBudget: ['user', 'calorie-budget'] as const,
}

export function useMe() {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: userKeys.me,
    queryFn: usersApi.getMe,
    enabled: isAuthenticated,
  })
}

export function useUpdateMe() {
  const queryClient = useQueryClient()
  const { setUser } = useAuth()
  return useMutation({
    mutationFn: (payload: UpdateUserPayload) => usersApi.updateMe(payload),
    onSuccess: ({ user, calorieBudget }) => {
      setUser(user)
      queryClient.setQueryData(userKeys.me, user)
      if (calorieBudget) {
        queryClient.setQueryData(userKeys.calorieBudget, calorieBudget)
      } else {
        queryClient.invalidateQueries({ queryKey: userKeys.calorieBudget })
      }
    },
  })
}

export function useCalorieBudget() {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: userKeys.calorieBudget,
    queryFn: usersApi.getCalorieBudget,
    enabled: isAuthenticated,
    retry: 1,
  })
}
