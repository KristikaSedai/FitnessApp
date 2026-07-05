/** Returns a local YYYY-MM-DD string (not UTC) for the given date, default today. */
export function toISODate(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatFriendlyDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  if (!year || !month || !day) return isoDate
  const date = new Date(year, month - 1, day)
  const today = toISODate()
  const yesterday = toISODate(new Date(Date.now() - 86_400_000))
  if (isoDate === today) return 'Today'
  if (isoDate === yesterday) return 'Yesterday'
  return date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
}
