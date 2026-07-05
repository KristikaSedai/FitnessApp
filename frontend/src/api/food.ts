import { httpClient } from './client'
import type { CreateFoodPayload, FoodDayResponse } from '../types'

export async function getFoodForDate(date: string): Promise<FoodDayResponse> {
  const { data } = await httpClient.get<FoodDayResponse>('/food', { params: { date } })
  return data
}

export async function createFoodEntry(payload: CreateFoodPayload) {
  const { data } = await httpClient.post('/food', payload)
  return data
}

export async function deleteFoodEntry(id: string): Promise<void> {
  await httpClient.delete(`/food/${id}`)
}
