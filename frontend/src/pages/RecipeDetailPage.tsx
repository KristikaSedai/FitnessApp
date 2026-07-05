import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Spinner } from '../components/ui/Spinner'
import { useRecipe, useRecipeAlternatives } from '../hooks/useRecipes'

export function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const recipe = useRecipe(id)
  const [showAlternatives, setShowAlternatives] = useState(false)
  const alternatives = useRecipeAlternatives(id, showAlternatives)

  return (
    <div className="flex flex-col gap-6">
      <Link to="/recipes" className="text-sm font-medium text-brand-600 hover:underline">
        ← Back to recipes
      </Link>

      {recipe.isLoading && <Spinner />}
      {recipe.isError && <ErrorState onRetry={() => recipe.refetch()} />}

      {recipe.data && (
        <>
          <div>
            <p className="text-xl font-semibold text-ink">{recipe.data.name}</p>
            {recipe.data.description && <p className="mt-1 text-sm text-ink-muted">{recipe.data.description}</p>}
            <div className="mt-3 flex flex-wrap gap-1">
              {recipe.data.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-ink-secondary">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <Card>
            <div className="grid grid-cols-4 gap-3 text-center">
              <div>
                <p className="text-lg font-semibold text-brand-600">{recipe.data.calories}</p>
                <p className="text-xs text-ink-muted">Calories</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-ink">{recipe.data.protein}g</p>
                <p className="text-xs text-ink-muted">Protein</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-ink">{recipe.data.carbs}g</p>
                <p className="text-xs text-ink-muted">Carbs</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-ink">{recipe.data.fat}g</p>
                <p className="text-xs text-ink-muted">Fat</p>
              </div>
            </div>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Ingredients</CardTitle>
              </CardHeader>
              {recipe.data.ingredients.length === 0 ? (
                <p className="text-sm text-ink-muted">No ingredients listed.</p>
              ) : (
                <ul className="list-inside list-disc space-y-1 text-sm text-ink-secondary">
                  {recipe.data.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>
              )}
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Instructions</CardTitle>
              </CardHeader>
              {recipe.data.instructions.length === 0 ? (
                <p className="text-sm text-ink-muted">No instructions listed.</p>
              ) : (
                <ol className="list-inside list-decimal space-y-1.5 text-sm text-ink-secondary">
                  {recipe.data.instructions.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              )}
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Lower-calorie alternatives</CardTitle>
              <Button
                size="sm"
                variant={showAlternatives ? 'secondary' : 'primary'}
                onClick={() => setShowAlternatives((v) => !v)}
              >
                {showAlternatives ? 'Hide' : 'Find alternatives'}
              </Button>
            </CardHeader>
            {showAlternatives && (
              <>
                {alternatives.isLoading && <Spinner />}
                {alternatives.isError && <ErrorState onRetry={() => alternatives.refetch()} />}
                {alternatives.data && alternatives.data.length === 0 && (
                  <EmptyState title="No lower-calorie alternatives found" />
                )}
                {alternatives.data && alternatives.data.length > 0 && (
                  <ul className="flex flex-col gap-2">
                    {alternatives.data.map((alt) => (
                      <li
                        key={alt.id}
                        className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2"
                      >
                        <Link to={`/recipes/${alt.id}`} className="text-sm font-medium text-ink hover:underline">
                          {alt.name}
                        </Link>
                        <span className="text-xs text-good">
                          {alt.calories} kcal · saves {alt.caloriesSaved}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </Card>
        </>
      )}
    </div>
  )
}
