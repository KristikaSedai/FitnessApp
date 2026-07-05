import { httpClient } from './client'
import type { Recipe, RecipeAlternative } from '../types'

export async function getRecipes(tags?: string[]): Promise<Recipe[]> {
  const { data } = await httpClient.get<Recipe[]>('/recipes', {
    params: tags && tags.length > 0 ? { tags: tags.join(',') } : undefined,
  })
  return data
}

export async function getRecipe(id: string): Promise<Recipe> {
  const { data } = await httpClient.get<Recipe>(`/recipes/${id}`)
  return data
}

export async function getRecipeSuggestions(
  remainingCalories: number,
  tags?: string[],
): Promise<Recipe[]> {
  const { data } = await httpClient.get<Recipe[]>('/recipes/suggestions', {
    params: {
      remainingCalories,
      ...(tags && tags.length > 0 ? { tags: tags.join(',') } : {}),
    },
  })
  return data
}

export async function getRecipeAlternatives(id: string): Promise<RecipeAlternative[]> {
  const { data } = await httpClient.get<RecipeAlternative[]>(`/recipes/${id}/alternatives`)
  return data
}
