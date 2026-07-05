import { useQuery } from '@tanstack/react-query'
import { quotesApi } from '../api'
import { useAuth } from '../context/AuthContext'

export function useTodayQuote() {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: ['quotes', 'today'],
    queryFn: quotesApi.getTodayQuote,
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 60,
  })
}
