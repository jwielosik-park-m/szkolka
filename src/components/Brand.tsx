import { cn } from '@/lib/cn'

interface BrandProps {
  /** Sam znak, bez nazwy. Używany w zwiniętym menu. */
  compact?: boolean
  className?: string
}

export function Brand({ compact = false, className }: BrandProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg viewBox="4 4 24 24" aria-hidden="true" className="size-8 shrink-0">
        <path
          className="fill-leaf-600"
          fillRule="evenodd"
          d="M4 4h19l5 5v14l-5 5H4z M22 13.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"
        />
        <circle cx="11" cy="16" r="4.5" className="fill-leaf-100" />
      </svg>
      <span className={compact ? 'sr-only' : 'font-display text-xl font-bold'}>Park-M</span>
    </span>
  )
}
