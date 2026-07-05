import { useQuery } from '@tanstack/react-query'
import { recipesApi } from '../api'
import { useAuth } from '../context/AuthContext'

export const recipeKeys = {
  list: (tags?: string[]) => ['recipes', 'list', tags ?? []] as const,
  detail: (id: string) => ['recipes', 'detail', id] as const,
  suggestions: (remainingCalories: number, tags?: string[]) =>
    ['recipes', 'suggestions', remainingCalories, tags ?? []] as const,
  alternatives: (id: string) => ['recipes', 'alternatives', id] as const,
}

export function useRecipes(tags?: string[]) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: recipeKeys.list(tags),
    queryFn: () => recipesApi.getRecipes(tags),
    enabled: isAuthenticated,
  })
}

export function useRecipe(id: string | undefined) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: recipeKeys.detail(id ?? ''),
    queryFn: () => recipesApi.getRecipe(id as string),
    enabled: isAuthenticated && Boolean(id),
  })
}

export function useRecipeSuggestions(remainingCalories: number | null, tags?: string[]) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: recipeKeys.suggestions(remainingCalories ?? 0, tags),
    queryFn: () => recipesApi.getRecipeSuggestions(remainingCalories as number, tags),
    enabled: isAuthenticated && remainingCalories !== null,
  })
}

export function useRecipeAlternatives(id: string | undefined, enabled: boolean) {
  const { isAuthenticated } = useAuth()
  return useQuery({
    queryKey: recipeKeys.alternatives(id ?? ''),
    queryFn: () => recipesApi.getRecipeAlternatives(id as string),
    enabled: isAuthenticated && Boolean(id) && enabled,
  })
}
