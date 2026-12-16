import { ChevronDown } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export interface SelectOption<T extends string = string> {
  value: T
  label: string
}

interface SelectProps extends Omit<ComponentProps<'select'>, 'children'> {
  options: ReadonlyArray<SelectOption>
  /** Etykieta pustej opcji na początku listy. Bez niej pusta opcja nie istnieje. */
  emptyLabel?: string
}

export function Select({ options, emptyLabel, className, ...props }: SelectProps) {
  return (
    <span className={cn('relative block', className)}>
      <select
        className={cn(
          'h-11 w-full cursor-pointer appearance-none truncate rounded-control border border-line-strong bg-surface pl-3 pr-9 text-base text-ink',
          'aria-[invalid=true]:border-out',
        )}
        {...props}
      >
        {emptyLabel !== undefined && <option value="">{emptyLabel}</option>}
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
      />
    </span>
  )
}
