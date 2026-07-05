import { Link } from 'react-router-dom'
import { Card, CardHeader, CardTitle } from '../components/ui/Card'
import { ProgressRing } from '../components/ui/ProgressRing'
import { Sparkline } from '../components/charts/Sparkline'
import { useCalorieBudget } from '../hooks/useUser'
import { useFoodForDate } from '../hooks/useFood'
import { useTodayQuote } from '../hooks/useQuotes'
import { useProgressSummary } from '../hooks/useProgress'
import { useAuth } from '../context/AuthContext'
import { toISODate } from '../utils/date'
import { Spinner } from '../components/ui/Spinner'

export function DashboardPage() {
  const { user } = useAuth()
  const today = toISODate()
  const quote = useTodayQuote()
  const calorieBudget = useCalorieBudget()
  const food = useFoodForDate(today)
  const progress = useProgressSummary(14)

  const consumed = food.data?.totals.calories ?? 0
  const budget = calorieBudget.data?.calorieBudget ?? 0
  const remaining = food.data?.remaining ?? Math.max(0, budget - consumed)

  const weightSparkData = (progress.data?.weightTrend ?? []).map((p) => p.weightKg)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xl font-semibold text-ink">
          {user ? `Welcome back, ${user.name.split(' ')[0]}` : 'Welcome back'}
        </p>
        <p className="text-sm text-ink-muted">Here&apos;s where things stand today.</p>
      </div>

      <Card>
        {quote.isLoading && <Spinner className="py-4" />}
        {quote.data && (
          <blockquote>
            <p className="text-base italic text-ink">&ldquo;{quote.data.text}&rdquo;</p>
            <footer className="mt-2 text-sm text-ink-muted">— {quote.data.author}</footer>
          </blockquote>
        )}
        {quote.isError && <p className="text-sm text-ink-muted">No quote available today.</p>}
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col items-center justify-center gap-4 text-center">
          <CardHeader className="w-full justify-center">
            <CardTitle>Today&apos;s calories</CardTitle>
          </CardHeader>
          {(calorieBudget.isLoading || food.isLoading) && <Spinner />}
          {calorieBudget.isError && (
            <p className="text-sm text-ink-muted">
              Set up your profile to see a calorie budget.{' '}
              <Link to="/onboarding" className="font-medium text-brand-600 hover:underline">
                Finish onboarding
              </Link>
            </p>
          )}
          {calorieBudget.data && (
            <>
              <ProgressRing
                value={consumed}
                max={budget}
                label={`${Math.round(consumed)}`}
                sublabel={`of ${Math.round(budget)} kcal`}
              />
              <p className="text-sm text-ink-muted">
                {remaining >= 0
                  ? `${Math.round(remaining)} kcal remaining`
                  : `${Math.round(Math.abs(remaining))} kcal over budget`}
              </p>
            </>
          )}
          <div className="flex w-full gap-3">
            <Link
              to="/food"
              className="flex-1 rounded-lg bg-brand-500 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-brand-600"
            >
              + Log food
            </Link>
            <Link
              to="/workouts"
              className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-ink hover:bg-gray-50"
            >
              + Log workout
            </Link>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your progress</CardTitle>
          </CardHeader>
          {progress.isLoading && <Spinner />}
          {progress.isError && <p className="text-sm text-ink-muted">Progress data unavailable.</p>}
          {progress.data && (
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-brand-50 p-3 text-center">
                  <p className="text-2xl font-semibold text-brand-700">{progress.data.streakDays}</p>
                  <p className="text-xs text-ink-muted">Day streak</p>
                </div>
                <div className="rounded-xl bg-gray-50 p-3 text-center">
                  <p className="text-2xl font-semibold text-ink">{progress.data.totalWorkouts}</p>
                  <p className="text-xs text-ink-muted">Workouts (14d)</p>
                </div>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Weight trend
                </p>
                {weightSparkData.length >= 2 ? (
                  <Sparkline data={weightSparkData} />
                ) : (
                  <p className="text-sm text-ink-muted">Log your weight to see a trend.</p>
                )}
              </div>
              <Link to="/progress" className="text-sm font-medium text-brand-600 hover:underline">
                View full progress →
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
