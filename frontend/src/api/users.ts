import { httpClient } from './client'
import type { CalorieBudget, UpdateUserPayload, UpdateUserResponse, User } from '../types'

export async function getMe(): Promise<User> {
  const { data } = await httpClient.get<User>('/users/me')
  return data
}

export async function updateMe(payload: UpdateUserPayload): Promise<UpdateUserResponse> {
  const { data } = await httpClient.put<UpdateUserResponse>('/users/me', payload)
  return data
}

export async function getCalorieBudget(): Promise<CalorieBudget> {
  const { data } = await httpClient.get<CalorieBudget>('/users/me/calorie-budget')
  return data
}
