import { useQuery } from '@tanstack/react-query'
import { progressApi } from '../api'
import { useAuth } from '../context/AuthContext'

export function useProgressSummary(days = 30) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: ['progress', 'summary', days],
    queryFn: () => progressApi.getProgressSummary(days),
    enabled: isAuthenticated,
  })
}
