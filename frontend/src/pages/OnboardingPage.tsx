import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ApiError } from '../api'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { ErrorState } from '../components/ui/ErrorState'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { Spinner } from '../components/ui/Spinner'
import { useCalorieBudget, useUpdateMe } from '../hooks/useUser'
import type { ActivityLevel, Goal, Sex, UpdateUserPayload } from '../types'

const activityLevels: { value: ActivityLevel; label: string }[] = [
  { value: 'SEDENTARY', label: 'Sedentary (little to no exercise)' },
  { value: 'LIGHT', label: 'Light (1-3 days/week)' },
  { value: 'MODERATE', label: 'Moderate (3-5 days/week)' },
  { value: 'ACTIVE', label: 'Active (6-7 days/week)' },
  { value: 'VERY_ACTIVE', label: 'Very active (physical job / 2x/day)' },
]

const goals: { value: Goal; label: string }[] = [
  { value: 'LOSE', label: 'Lose weight' },
  { value: 'MAINTAIN', label: 'Maintain weight' },
  { value: 'GAIN', label: 'Gain weight' },
]

export function OnboardingPage() {
  const navigate = useNavigate()
  const updateMe = useUpdateMe()
  const calorieBudget = useCalorieBudget()
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [sex, setSex] = useState<Sex>('FEMALE')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [heightCm, setHeightCm] = useState('')
  const [weightKg, setWeightKg] = useState('')
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>('MODERATE')
  const [goal, setGoal] = useState<Goal>('MAINTAIN')
  const [goalRateKgPerWeek, setGoalRateKgPerWeek] = useState('0.5')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)

    const payload: UpdateUserPayload = {
      sex,
      dateOfBirth,
      heightCm: Number(heightCm),
      weightKg: Number(weightKg),
      activityLevel,
      goal,
      goalRateKgPerWeek: goal === 'MAINTAIN' ? 0 : Number(goalRateKgPerWeek),
    }

    try {
      await updateMe.mutateAsync(payload)
      setSubmitted(true)
      await calorieBudget.refetch()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not save your profile.')
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-4 py-10">
        <Card>
          <CardHeader>
            <CardTitle>Your daily targets</CardTitle>
          </CardHeader>
          {calorieBudget.isLoading && <Spinner />}
          {calorieBudget.isError && (
            <ErrorState
              message="Profile saved, but we couldn't load your calorie budget yet."
              onRetry={() => calorieBudget.refetch()}
            />
          )}
          {calorieBudget.data && (
            <div className="flex flex-col gap-4">
              <div className="rounded-xl bg-brand-50 p-4 text-center">
                <p className="text-xs font-medium uppercase tracking-wide text-brand-700">
                  Daily calorie budget
                </p>
                <p className="mt-1 text-3xl font-semibold text-brand-700">
                  {Math.round(calorieBudget.data.calorieBudget)} kcal
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-lg font-semibold text-ink">
                    {Math.round(calorieBudget.data.macros.proteinG)}g
                  </p>
                  <p className="text-xs text-ink-muted">Protein</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-ink">
                    {Math.round(calorieBudget.data.macros.carbsG)}g
                  </p>
                  <p className="text-xs text-ink-muted">Carbs</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-ink">
                    {Math.round(calorieBudget.data.macros.fatG)}g
                  </p>
                  <p className="text-xs text-ink-muted">Fat</p>
                </div>
              </div>
              <div className="flex justify-between text-xs text-ink-muted">
                <span>BMR: {Math.round(calorieBudget.data.bmr)} kcal</span>
                <span>TDEE: {Math.round(calorieBudget.data.tdee)} kcal</span>
              </div>
            </div>
          )}
          <Button className="mt-6 w-full" onClick={() => navigate('/', { replace: true })}>
            Go to dashboard
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-md flex-col justify-center px-4 py-10">
      <div className="mb-6 text-center">
        <p className="text-xl font-semibold text-ink">Let&apos;s set up your profile</p>
        <p className="mt-1 text-sm text-ink-muted">
          We&apos;ll use this to calculate your personal calorie and macro targets.
        </p>
      </div>
      <Card>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <Select label="Sex" value={sex} onChange={(e) => setSex(e.target.value as Sex)}>
            <option value="FEMALE">Female</option>
            <option value="MALE">Male</option>
          </Select>
          <Input
            label="Date of birth"
            type="date"
            required
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Height (cm)"
              type="number"
              min={0}
              required
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
            />
            <Input
              label="Weight (kg)"
              type="number"
              min={0}
              step="0.1"
              required
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
            />
          </div>
          <Select
            label="Activity level"
            value={activityLevel}
            onChange={(e) => setActivityLevel(e.target.value as ActivityLevel)}
          >
            {activityLevels.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </Select>
          <Select label="Goal" value={goal} onChange={(e) => setGoal(e.target.value as Goal)}>
            {goals.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </Select>
          {goal !== 'MAINTAIN' && (
            <Input
              label={`Target rate (kg/week ${goal === 'LOSE' ? 'to lose' : 'to gain'})`}
              type="number"
              min={0}
              step="0.1"
              value={goalRateKgPerWeek}
              onChange={(e) => setGoalRateKgPerWeek(e.target.value)}
            />
          )}
          {error && <p className="text-sm text-critical">{error}</p>}
          <Button type="submit" isLoading={updateMe.isPending} className="mt-1 w-full">
            Calculate my targets
          </Button>
        </form>
      </Card>
    </div>
  )
}
