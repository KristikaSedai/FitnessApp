import { httpClient } from './client'
import type { ProgressSummary } from '../types'

export async function getProgressSummary(days = 30): Promise<ProgressSummary> {
  const { data } = await httpClient.get<ProgressSummary>('/progress/summary', {
    params: { days },
  })
  return data
}
