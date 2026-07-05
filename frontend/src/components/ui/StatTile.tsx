import type { ReactNode } from 'react'

interface StatTileProps {
  label: string
  value: ReactNode
  sub?: ReactNode
  accent?: 'brand' | 'good' | 'critical'
}

const accentClasses: Record<NonNullable<StatTileProps['accent']>, string> = {
  brand: 'text-brand-600',
  good: 'text-good',
  critical: 'text-critical',
}

export function StatTile({ label, value, sub, accent = 'brand' }: StatTileProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-surface p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">{label}</p>
      <p className={`mt-1.5 text-2xl font-semibold ${accentClasses[accent]}`}>{value}</p>
      {sub && <p className="mt-1 text-xs text-ink-muted">{sub}</p>}
    </div>
  )
}
