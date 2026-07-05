/** Returns the [start, end) UTC boundaries for a given YYYY-MM-DD date string (defaults to today). */
export function dayBoundaries(dateStr?: string): { start: Date; end: Date } {
  const base = dateStr ? new Date(`${dateStr}T00:00:00.000Z`) : new Date();
  const start = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate()));
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 1);
  return { start, end };
}

export function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}
