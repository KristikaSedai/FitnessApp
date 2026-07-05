import { useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError } from '../api'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { Spinner } from '../components/ui/Spinner'
import { useCreateFoodEntry, useDeleteFoodEntry, useFoodForDate } from '../hooks/useFood'
import type { FoodEntry, MealType } from '../types'
import { formatFriendlyDate, toISODate } from '../utils/date'

const mealTypes: { value: MealType; label: string }[] = [
  { value: 'BREAKFAST', label: 'Breakfast' },
  { value: 'LUNCH', label: 'Lunch' },
  { value: 'DINNER', label: 'Dinner' },
  { value: 'SNACK', label: 'Snack' },
]

function emptyFormState() {
  return {
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    mealType: 'BREAKFAST' as MealType,
  }
}

export function FoodPage() {
  const [date, setDate] = useState(toISODate())
  const food = useFoodForDate(date)
  const createEntry = useCreateFoodEntry(date)
  const deleteEntry = useDeleteFoodEntry(date)
  const [form, setForm] = useState(emptyFormState())
  const [formError, setFormError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setFormError(null)
    try {
      await createEntry.mutateAsync({
        name: form.name,
        calories: Number(form.calories),
        protein: Number(form.protein || 0),
        carbs: Number(form.carbs || 0),
        fat: Number(form.fat || 0),
        mealType: form.mealType,
        loggedAt: new Date(`${date}T12:00:00`).toISOString(),
      })
      setForm(emptyFormState())
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Could not add this entry.')
    }
  }

  const entriesByMeal = new Map<MealType, FoodEntry[]>()
  for (const meal of mealTypes) entriesByMeal.set(meal.value, [])
  for (const entry of food.data?.entries ?? []) {
    entriesByMeal.get(entry.mealType)?.push(entry)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xl font-semibold text-ink">Food log</p>
          <p className="text-sm text-ink-muted">{formatFriendlyDate(date)}</p>
        </div>
        <input
          type="date"
          value={date}
          max={toISODate()}
          onChange={(e) => setDate(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-ink outline-none focus:border-brand-500"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-4">
          {food.isLoading && <Spinner />}
          {food.isError && <ErrorState onRetry={() => food.refetch()} />}
          {food.data && (
            <>
              <Card>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-lg font-semibold text-ink">
                      {Math.round(food.data.totals.calories)}
                    </p>
                    <p className="text-xs text-ink-muted">Consumed</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-ink">
                      {food.data.remaining !== null ? Math.round(food.data.remaining) : '—'}
                    </p>
                    <p className="text-xs text-ink-muted">Remaining</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-ink">
                      P{Math.round(food.data.totals.protein)} / C{Math.round(food.data.totals.carbs)} / F
                      {Math.round(food.data.totals.fat)}
                    </p>
                    <p className="text-xs text-ink-muted">Macros (g)</p>
                  </div>
                </div>
              </Card>

              {mealTypes.map((meal) => {
                const entries = entriesByMeal.get(meal.value) ?? []
                return (
                  <Card key={meal.value}>
                    <CardHeader>
                      <CardTitle>{meal.label}</CardTitle>
                      <span className="text-xs text-ink-muted">
                        {entries.reduce((sum, e) => sum + e.calories, 0)} kcal
                      </span>
                    </CardHeader>
                    {entries.length === 0 ? (
                      <p className="text-sm text-ink-muted">No entries yet.</p>
                    ) : (
                      <ul className="flex flex-col gap-2">
                        {entries.map((entry) => (
                          <li
                            key={entry.id}
                            className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2"
                          >
                            <div>
                              <p className="text-sm font-medium text-ink">{entry.name}</p>
                              <p className="text-xs text-ink-muted">
                                {entry.calories} kcal · P{entry.protein} C{entry.carbs} F{entry.fat}
                              </p>
                            </div>
                            <button
                              onClick={() => deleteEntry.mutate(entry.id)}
                              disabled={deleteEntry.isPending}
                              className="text-xs font-medium text-critical hover:underline disabled:opacity-50"
                            >
                              Delete
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Card>
                )
              })}
            </>
          )}
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Add food</CardTitle>
          </CardHeader>
          <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <Input
              label="Name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <Select
              label="Meal"
              value={form.mealType}
              onChange={(e) => setForm((f) => ({ ...f, mealType: e.target.value as MealType }))}
            >
              {mealTypes.map((meal) => (
                <option key={meal.value} value={meal.value}>
                  {meal.label}
                </option>
              ))}
            </Select>
            <Input
              label="Calories"
              type="number"
              min={0}
              required
              value={form.calories}
              onChange={(e) => setForm((f) => ({ ...f, calories: e.target.value }))}
            />
            <div className="grid grid-cols-3 gap-2">
              <Input
                label="Protein (g)"
                type="number"
                min={0}
                value={form.protein}
                onChange={(e) => setForm((f) => ({ ...f, protein: e.target.value }))}
              />
              <Input
                label="Carbs (g)"
                type="number"
                min={0}
                value={form.carbs}
                onChange={(e) => setForm((f) => ({ ...f, carbs: e.target.value }))}
              />
              <Input
                label="Fat (g)"
                type="number"
                min={0}
                value={form.fat}
                onChange={(e) => setForm((f) => ({ ...f, fat: e.target.value }))}
              />
            </div>
            {formError && <p className="text-sm text-critical">{formError}</p>}
            <Button type="submit" isLoading={createEntry.isPending} className="mt-1 w-full">
              Add entry
            </Button>
          </form>
        </Card>
      </div>

      {food.data && food.data.entries.length === 0 && (
        <EmptyState title="No food logged for this day" description="Use the form to add your first entry." />
      )}
    </div>
  )
}
