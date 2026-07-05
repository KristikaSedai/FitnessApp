/**
 * App-wide configuration constants.
 *
 * APP_NAME is centralized here (rather than hardcoded across pages/components)
 * so the product can be renamed later by changing a single value.
 */
export const APP_NAME = 'FitnessApp'

export const API_URL: string =
  import.meta.env.VITE_API_URL ?? 'http://localhost:4000/api'

export const AUTH_TOKEN_STORAGE_KEY = 'fitnessapp_token'
export const AUTH_USER_STORAGE_KEY = 'fitnessapp_user'
