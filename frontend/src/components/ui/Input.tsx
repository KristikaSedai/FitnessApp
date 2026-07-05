import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, className = '', ...rest }, ref) => {
    const inputId = id ?? rest.name
    return (
      <label className="flex flex-col gap-1.5" htmlFor={inputId}>
        {label && <span className="text-sm font-medium text-ink-secondary">{label}</span>}
        <input
          ref={ref}
          id={inputId}
          className={`rounded-lg border px-3 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
            error ? 'border-critical' : 'border-gray-200'
          } ${className}`}
          {...rest}
        />
        {error && <span className="text-xs text-critical">{error}</span>}
        {hint && !error && <span className="text-xs text-ink-muted">{hint}</span>}
      </label>
    )
  },
)
Input.displayName = 'Input'
