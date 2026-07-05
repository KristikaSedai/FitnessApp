import { httpClient } from './client'
import type { Quote } from '../types'

export async function getTodayQuote(): Promise<Quote> {
  const { data } = await httpClient.get<Quote>('/quotes/today')
  return data
}
