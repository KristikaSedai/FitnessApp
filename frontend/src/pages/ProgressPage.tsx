import { useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError } from '../api'
import { CaloriesVsBudgetChart } from '../components/charts/CaloriesVsBudgetChart'
import { WeightTrendChart } from '../components/charts/WeightTrendChart'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { EmptyState } from '../components/ui/EmptyState'
import { ErrorState } from '../components/ui/ErrorState'
import { Input } from '../components/ui/Input'
import { Spinner } from '../components/ui/Spinner'
import { StatTile } from '../components/ui/StatTile'
import { useProgressSummary } from '../hooks/useProgress'
import { useCreateWeightEntry } from '../hooks/useWeight'

const rangeOptions = [
  { label: '7 days', value: 7 },
  { label: '30 days', value: 30 },
  { label: '90 days', value: 90 },
]

function LogWeightForm() {
  const createWeightEntry = useCreateWeightEntry()
  const [weightKg, setWeightKg] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(false)
    try {
      await createWeightEntry.mutateAsync({
        weightKg: Number(weightKg),
        loggedAt: new Date().toISOString(),
      })
      setWeightKg('')
      setSuccess(true)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not log your weight.')
    }
  }

  return (
    <form className="flex flex-wrap items-end gap-3" onSubmit={handleSubmit}>
      <Input
        label="Log a weigh-in (kg)"
        type="number"
        min={0}
        step="0.1"
        required
        value={weightKg}
        onChange={(e) => {
          setWeightKg(e.target.value)
          setSuccess(false)
        }}
        className="w-32"
      />
      <Button type="submit" isLoading={createWeightEntry.isPending}>
        Log weight
      </Button>
      {error && <p className="text-sm text-critical">{error}</p>}
      {success && <p className="text-sm text-good">Logged!</p>}
    </form>
  )
}

export function ProgressPage() {
  const [days, setDays] = useState(30)
  const progress = useProgressSummary(days)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xl font-semibold text-ink">Progress</p>
          <p className="text-sm text-ink-muted">Trends over the last {days} days.</p>
        </div>
        <div className="flex gap-1 rounded-lg border border-gray-200 p-1">
          {rangeOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setDays(option.value)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                days === option.value ? 'bg-brand-500 text-white' : 'text-ink-secondary hover:bg-gray-50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {progress.isLoading && <Spinner />}
      {progress.isError && <ErrorState onRetry={() => progress.refetch()} />}

      {progress.data && (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatTile label="Day streak" value={progress.data.streakDays} />
            <StatTile label="Total workouts" value={progress.data.totalWorkouts} />
            <StatTile label="Calories burned" value={progress.data.totalCaloriesBurned.toLocaleString()} />
            <StatTile label="Avg daily calories" value={progress.data.averageDailyCalories.toLocaleString()} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Weight trend</CardTitle>
            </CardHeader>
            <div className="flex flex-col gap-4">
              <LogWeightForm />
              {progress.data.weightTrend.length >= 2 ? (
                <WeightTrendChart data={progress.data.weightTrend} />
              ) : (
                <EmptyState
                  title="Not enough weight data yet"
                  description="Log your weight a couple of times to see a trend line."
                />
              )}
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Calories vs budget</CardTitle>
            </CardHeader>
            {progress.data.avgCaloriesVsBudget.length >= 2 ? (
              <CaloriesVsBudgetChart data={progress.data.avgCaloriesVsBudget} />
            ) : (
              <EmptyState
                title="Not enough calorie data yet"
                description="Complete your profile and log meals across a few days to see this trend."
              />
            )}
          </Card>
        </>
      )}
    </div>
  )
}
