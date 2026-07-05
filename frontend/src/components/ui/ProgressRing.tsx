interface ProgressRingProps {
  value: number
  max: number
  size?: number
  strokeWidth?: number
  label?: string
  sublabel?: string
}

/**
 * Meter-style ring: fill carries severity (brand -> warning -> critical as the
 * value approaches/exceeds the max), track is a lighter step of the same ramp.
 */
export function ProgressRing({
  value,
  max,
  size = 160,
  strokeWidth = 14,
  label,
  sublabel,
}: ProgressRingProps) {
  const safeMax = max > 0 ? max : 1
  const ratio = Math.max(0, value / safeMax)
  const pct = Math.min(1, ratio)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference * (1 - pct)

  let fillColor = 'var(--color-brand-500)'
  if (ratio > 1) {
    fillColor = 'var(--color-critical)'
  } else if (ratio > 0.85) {
    fillColor = 'var(--color-warning)'
  }

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-brand-100)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={fillColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 0.4s ease, stroke 0.4s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {label && <span className="text-2xl font-semibold text-ink">{label}</span>}
        {sublabel && <span className="text-xs text-ink-muted">{sublabel}</span>}
      </div>
    </div>
  )
}
