import { Line, LineChart, ResponsiveContainer, YAxis } from 'recharts'

interface SparklineProps {
  data: number[]
  height?: number
  color?: string
}

/** Minimal trend sparkline: no axes/gridlines, a thin 2px line, one accent hue. */
export function Sparkline({ data, height = 40, color = 'var(--color-brand-500)' }: SparklineProps) {
  if (data.length < 2) {
    return <div style={{ height }} className="flex items-center text-xs text-ink-muted">Not enough data yet</div>
  }

  const points = data.map((value, index) => ({ index, value }))

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={points} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
        <YAxis hide domain={['dataMin', 'dataMax']} />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
