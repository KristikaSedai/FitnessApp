import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { WeightTrendPoint } from '../../types'

interface WeightTrendChartProps {
  data: WeightTrendPoint[]
  unit?: string
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

interface TooltipPayloadItem {
  value: number
  payload: WeightTrendPoint
}

function ChartTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayloadItem[] }) {
  if (!active || !payload || payload.length === 0) return null
  const point = payload[0]
  return (
    <div className="rounded-lg border border-gray-100 bg-surface px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-ink">{formatDate(point.payload.date)}</p>
      <p className="text-ink-secondary">{point.value.toFixed(1)} kg</p>
    </div>
  )
}

export function WeightTrendChart({ data }: WeightTrendChartProps) {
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
          width={40}
          domain={['auto', 'auto']}
        />
        <Tooltip content={<ChartTooltip />} />
        <Line
          type="monotone"
          dataKey="weightKg"
          name="Weight"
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
