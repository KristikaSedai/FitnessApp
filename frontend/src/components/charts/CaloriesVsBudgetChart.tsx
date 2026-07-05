import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { CaloriesVsBudgetPoint } from '../../types'

interface CaloriesVsBudgetChartProps {
  data: CaloriesVsBudgetPoint[]
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

interface TooltipPayloadItem {
  value: number
  name: string
  color: string
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string
}) {
  if (!active || !payload || payload.length === 0) return null
  return (
    <div className="rounded-lg border border-gray-100 bg-surface px-3 py-2 text-xs shadow-md">
      <p className="mb-1 font-medium text-ink">{formatDate(label ?? '')}</p>
      {payload.map((item) => (
        <p key={item.name} className="text-ink-secondary">
          {item.name}: {Math.round(item.value)} kcal
        </p>
      ))}
    </div>
  )
}

/** "Line vs baseline": calories consumed (accent) against the calorie budget (recessive baseline). */
export function CaloriesVsBudgetChart({ data }: CaloriesVsBudgetChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: -16 }}>
        <CartesianGrid stroke="var(--color-gridline)" vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatDate}
          tick={{ fill: 'var(--color-ink-muted)', fontSize: 12 }}
          axisLine={{ stroke: 'var(--color-baseline)' }}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: 'var(--color-ink-muted)', fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={48}
        />
        <Tooltip content={<ChartTooltip />} />
        <Legend
          verticalAlign="top"
          height={32}
          formatter={(value) => <span className="text-xs text-ink-secondary">{value}</span>}
        />
        <Line
          type="monotone"
          dataKey="budget"
          name="Budget"
          stroke="var(--color-baseline)"
          strokeWidth={2}
          strokeDasharray="4 4"
          dot={false}
          isAnimationActive={false}
        />
        <Line
          type="monotone"
          dataKey="calories"
          name="Calories"
          stroke="var(--color-brand-500)"
          strokeWidth={2}
          dot={{ r: 3, fill: 'var(--color-brand-500)', stroke: 'var(--color-surface)', strokeWidth: 2 }}
          activeDot={{ r: 5 }}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
