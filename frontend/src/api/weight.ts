import { httpClient } from './client'
import type { CreateWeightPayload, WeightEntry } from '../types'

export async function getWeightHistory(): Promise<WeightEntry[]> {
  const { data } = await httpClient.get<WeightEntry[]>('/weight')
  return data
}

export async function createWeightEntry(payload: CreateWeightPayload): Promise<WeightEntry> {
  const { data } = await httpClient.post<WeightEntry>('/weight', payload)
  return data
}
