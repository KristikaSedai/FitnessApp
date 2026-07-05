import axios, { AxiosError, type AxiosInstance } from 'axios'
import { API_URL, AUTH_TOKEN_STORAGE_KEY } from '../config'
import type { ApiErrorPayload } from '../types'

export class ApiError extends Error {
  status?: number
  errors?: Record<string, string[]>

  constructor(message: string, status?: number, errors?: Record<string, string[]>) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

export const httpClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`)
  }
  return config
})

httpClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorPayload>) => {
    const status = error.response?.status
    const message =
      error.response?.data?.message ??
      error.message ??
      'Something went wrong talking to the server.'
    const errors = error.response?.data?.errors

    if (status === 401) {
      // Token invalid/expired: clear it so the app falls back to logged-out state.
      localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY)
    }

    return Promise.reject(new ApiError(message, status, errors))
  },
)
