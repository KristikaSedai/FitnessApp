import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-3 px-4 text-center">
      <p className="text-3xl font-semibold text-ink">404</p>
      <p className="text-sm text-ink-muted">This page doesn&apos;t exist.</p>
      <Link to="/" className="text-sm font-medium text-brand-600 hover:underline">
        Back to dashboard
      </Link>
    </div>
  )
}
