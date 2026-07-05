import { forwardRef } from 'react'
import type { SelectHTMLAttributes } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, id, className = '', children, ...rest }, ref) => {
    const selectId = id ?? rest.name
    return (
      <label className="flex flex-col gap-1.5" htmlFor={selectId}>
        {label && <span className="text-sm font-medium text-ink-secondary">{label}</span>}
        <select
          ref={ref}
          id={selectId}
          className={`rounded-lg border bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${
            error ? 'border-critical' : 'border-gray-200'
          } ${className}`}
          {...rest}
        >
          {children}
        </select>
        {error && <span className="text-xs text-critical">{error}</span>}
      </label>
    )
  },
)
Select.displayName = 'Select'
