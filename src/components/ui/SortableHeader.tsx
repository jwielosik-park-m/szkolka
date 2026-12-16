import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { SortDirection } from '@/types/common'

interface SortableHeaderProps {
  alignRight: boolean
  direction: SortDirection | false
  /** Brak oznacza kolumnę bez sortowania. */
  onToggle?: () => void
  children: ReactNode
}

const ICONS = { asc: ArrowUp, desc: ArrowDown, none: ArrowUpDown }
const ARIA_SORT = { asc: 'ascending', desc: 'descending', none: 'none' } as const

export function SortableHeader({
  alignRight,
  direction,
  onToggle,
  children,
}: SortableHeaderProps) {
  const state = direction || 'none'
  const Icon = ICONS[state]

  return (
    <th
      scope="col"
      aria-sort={onToggle ? ARIA_SORT[state] : undefined}
      className={cn('whitespace-nowrap px-3 py-2.5 font-semibold', alignRight && 'text-right')}
    >
      {onToggle ? (
        <button
          type="button"
          onClick={onToggle}
          className="inline-flex items-center gap-1.5 rounded-control font-semibold hover:text-leaf-700"
        >
          {children}
          <Icon aria-hidden className={cn('size-3.5', state === 'none' && 'text-line-strong')} />
        </button>
      ) : (
        children
      )}
    </th>
  )
}
