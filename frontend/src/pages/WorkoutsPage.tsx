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
import { useCreateWorkout, useDeleteWorkout, useWorkoutSuggestions, useWorkoutsForDate } from '../hooks/useWorkouts'
import type { Equipment, WorkoutGoal, WorkoutType } from '../types'
import { formatFriendlyDate, toISODate } from '../utils/date'

const equipmentOptions: Equipment[] = [
  'BODYWEIGHT',
  'DUMBBELLS',
  'BARBELL',
  'KETTLEBELL',
  'RESISTANCE_BAND',
  'GYM_MACHINE',
]

const workoutTypeOptions: { value: WorkoutType; label: string }[] = [
  { value: 'STRENGTH', label: 'Strength' },
  { value: 'CARDIO', label: 'Cardio' },
  { value: 'MOBILITY', label: 'Mobility' },
]

const goalOptions: { value: WorkoutGoal; label: string }[] = workoutTypeOptions

function emptyFormState() {
  return {
    name: '',
    type: 'STRENGTH' as WorkoutType,
    durationMinutes: '30',
    caloriesBurned: '',
    notes: '',
  }
}

export function WorkoutsPage() {
  const [date, setDate] = useState(toISODate())
  const workouts = useWorkoutsForDate(date)
  const createWorkout = useCreateWorkout(date)
  const deleteWorkout = useDeleteWorkout(date)
  const [form, setForm] = useState(emptyFormState())
  const [formError, setFormError] = useState<string | null>(null)

  const [minutes, setMinutes] = useState('30')
  const [equipment, setEquipment] = useState<Equipment[]>(['BODYWEIGHT'])
  const [goal, setGoal] = useState<WorkoutGoal>('STRENGTH')
  const [suggestionParams, setSuggestionParams] = useState<{
    minutes: number
    equipment: string[]
    goal: string
  } | null>(null)
  const suggestions = useWorkoutSuggestions(suggestionParams)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setFormError(null)
    try {
      await createWorkout.mutateAsync({
        name: form.name,
        type: form.type,
        durationMinutes: Number(form.durationMinutes),
        caloriesBurned: form.caloriesBurned ? Number(form.caloriesBurned) : undefined,
        notes: form.notes || undefined,
        loggedAt: new Date(`${date}T12:00:00`).toISOString(),
      })
      setForm(emptyFormState())
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Could not log this workout.')
    }
  }

  function toggleEquipment(item: Equipment) {
    setEquipment((prev) => (prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item]))
  }

  function handleSuggest() {
    setSuggestionParams({ minutes: Number(minutes), equipment, goal })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xl font-semibold text-ink">Workouts</p>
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
          {workouts.isLoading && <Spinner />}
          {workouts.isError && <ErrorState onRetry={() => workouts.refetch()} />}
          {workouts.data && workouts.data.entries.length === 0 && (
            <EmptyState title="No workouts logged" description="Use the form to log your first workout." />
          )}
          {workouts.data && workouts.data.entries.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Logged workouts</CardTitle>
                <span className="text-xs text-ink-muted">
                  {workouts.data.totalCaloriesBurned} kcal burned
                </span>
              </CardHeader>
              <ul className="flex flex-col gap-2">
                {workouts.data.entries.map((workout) => (
                  <li
                    key={workout.id}
                    className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2"
                  >
                    <div>
                      <p className="text-sm font-medium text-ink">{workout.name}</p>
                      <p className="text-xs text-ink-muted">
                        {workout.type} · {workout.durationMinutes} min
                        {workout.caloriesBurned ? ` · ${workout.caloriesBurned} kcal` : ''}
                      </p>
                      {workout.notes && <p className="mt-0.5 text-xs text-ink-muted">{workout.notes}</p>}
                    </div>
                    <button
                      onClick={() => deleteWorkout.mutate(workout.id)}
                      disabled={deleteWorkout.isPending}
                      className="text-xs font-medium text-critical hover:underline disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Suggest a workout</CardTitle>
            </CardHeader>
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Minutes available"
                  type="number"
                  min={5}
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                />
                <Select label="Goal" value={goal} onChange={(e) => setGoal(e.target.value as WorkoutGoal)}>
                  {goalOptions.map((g) => (
                    <option key={g.value} value={g.value}>
                      {g.label}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <p className="mb-1.5 text-sm font-medium text-ink-secondary">Equipment available</p>
                <div className="flex flex-wrap gap-2">
                  {equipmentOptions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleEquipment(item)}
                      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                        equipment.includes(item)
                          ? 'border-brand-500 bg-brand-50 text-brand-700'
                          : 'border-gray-200 text-ink-secondary hover:bg-gray-50'
                      }`}
                    >
                      {item.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
              <Button onClick={handleSuggest} isLoading={suggestions.isFetching}>
                Get suggestion
              </Button>

              {suggestionParams && (
                <div className="mt-2">
                  {suggestions.isLoading && <Spinner />}
                  {suggestions.isError && <ErrorState onRetry={() => suggestions.refetch()} />}
                  {suggestions.data && suggestions.data.exercises.length === 0 && (
                    <EmptyState
                      title="No matching exercises"
                      description="Try selecting different equipment or more time."
                    />
                  )}
                  {suggestions.data && suggestions.data.exercises.length > 0 && (
                    <div className="rounded-xl bg-brand-50 p-4">
                      <p className="font-medium text-brand-700">
                        {goalOptions.find((g) => g.value === goal)?.label} workout
                      </p>
                      <p className="mb-3 text-xs text-brand-700/80">
                        {suggestions.data.totalMinutes} minutes total · ~
                        {suggestions.data.estimatedCaloriesBurned} kcal
                      </p>
                      <ul className="flex flex-col gap-1.5 text-sm text-ink-secondary">
                        {suggestions.data.exercises.map((exercise) => (
                          <li key={exercise.exerciseId} className="flex justify-between">
                            <span>{exercise.name}</span>
                            <span className="text-ink-muted">
                              {exercise.sets && exercise.reps
                                ? `${exercise.sets}×${exercise.reps}`
                                : `${exercise.estimatedMinutes} min`}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Log a workout</CardTitle>
          </CardHeader>
          <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <Input
              label="Name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <Select
              label="Type"
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as WorkoutType }))}
            >
              {workoutTypeOptions.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </Select>
            <div className="grid grid-cols-2 gap-2">
              <Input
                label="Duration (min)"
                type="number"
                min={1}
                required
                value={form.durationMinutes}
                onChange={(e) => setForm((f) => ({ ...f, durationMinutes: e.target.value }))}
              />
              <Input
                label="Calories burned"
                type="number"
                min={0}
                value={form.caloriesBurned}
                onChange={(e) => setForm((f) => ({ ...f, caloriesBurned: e.target.value }))}
              />
            </div>
            <Input
              label="Notes"
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            />
            {formError && <p className="text-sm text-critical">{formError}</p>}
            <Button type="submit" isLoading={createWorkout.isPending} className="mt-1 w-full">
              Log workout
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
