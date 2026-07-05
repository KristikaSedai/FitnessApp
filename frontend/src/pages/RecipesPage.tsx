import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useFoodForDate } from '../hooks/useFood'
import { useRecipeSuggestions, useRecipes } from '../hooks/useRecipes'
import { useCalorieBudget } from '../hooks/useUser'
import type { Recipe } from '../types'
import { toISODate } from '../utils/date'

function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link to={`/recipes/${recipe.id}`}>
      <Card className="flex h-full flex-col gap-2 transition-shadow hover:shadow-md">
        <p className="font-medium text-ink">{recipe.name}</p>
        {recipe.description && (
          <p className="line-clamp-2 text-sm text-ink-muted">{recipe.description}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-sm font-semibold text-brand-600">{recipe.calories} kcal</span>
          <div className="flex flex-wrap gap-1">
            {recipe.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-ink-secondary">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  )
}

export function RecipesPage() {
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const recipes = useRecipes(selectedTags)
  const calorieBudget = useCalorieBudget()
  const food = useFoodForDate(toISODate())

  const remaining = food.data?.remaining ?? null
  const suggestions = useRecipeSuggestions(showSuggestions ? remaining : null, selectedTags)

  const allTags = useMemo(() => {
    const tagSet = new Set<string>()
    for (const recipe of recipes.data ?? []) {
      for (const tag of recipe.tags) tagSet.add(tag)
    }
    return Array.from(tagSet).sort()
  }, [recipes.data])

  function toggleTag(tag: string) {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xl font-semibold text-ink">Recipes</p>
          <p className="text-sm text-ink-muted">Browse recipes or get a suggestion that fits your day.</p>
        </div>
        <Button
          variant={showSuggestions ? 'secondary' : 'primary'}
          disabled={remaining === null || calorieBudget.isError}
          onClick={() => setShowSuggestions((v) => !v)}
        >
          {showSuggestions ? 'Hide suggestions' : 'Suggest for my remaining calories'}
        </Button>
      </div>

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                selectedTags.includes(tag)
                  ? 'border-brand-500 bg-brand-50 text-brand-700'
                  : 'border-gray-200 text-ink-secondary hover:bg-gray-50'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {showSuggestions && (
        <Card>
          <CardHeader>
            <CardTitle>
              Suggestions for {remaining !== null ? `${Math.round(remaining)} kcal` : '...'} remaining
            </CardTitle>
          </CardHeader>
          {suggestions.isLoading && <Spinner />}
          {suggestions.isError && <ErrorState onRetry={() => suggestions.refetch()} />}
          {suggestions.data && suggestions.data.length === 0 && (
            <EmptyState title="No matching suggestions" description="Try adjusting your tag filters." />
          )}
          {suggestions.data && suggestions.data.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {suggestions.data.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </Card>
      )}

      {recipes.isLoading && <Spinner />}
      {recipes.isError && <ErrorState onRetry={() => recipes.refetch()} />}
      {recipes.data && recipes.data.length === 0 && (
        <EmptyState title="No recipes found" description="Try clearing your tag filters." />
      )}
      {recipes.data && recipes.data.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.data.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  )
}
