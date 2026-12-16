import { Link } from 'react-router'
import { cn } from '@/lib/cn'

export interface Stat {
  label: string
  value: string
  detail?: string
  /** Strona, na której widać, z czego wynika liczba. */
  to?: string
  isWarning?: boolean
}

/** Najważniejsze liczby w jednym pasku. Niepełny ostatni rząd rozciąga się na całą szerokość. */
export function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <dl className="flex flex-wrap gap-px overflow-hidden rounded-card border border-line bg-line">
      {stats.map(({ label, value, detail, to, isWarning }) => (
        <div
          key={label}
          className={cn(
            'relative flex flex-1 basis-40 flex-col gap-0.5 p-4',
            isWarning ? 'bg-low-soft' : 'bg-surface',
          )}
        >
          <dt className={cn('text-sm', isWarning ? 'text-low-ink' : 'text-ink-muted')}>
            {to ? (
              <Link
                to={to}
                className="rounded-sm underline decoration-line-strong underline-offset-4 after:absolute after:inset-0 hover:decoration-ink"
              >
                {label}
              </Link>
            ) : (
              label
            )}
          </dt>
          <dd className="font-display text-xl font-semibold">{value}</dd>
          {detail && (
            <dd className={cn('text-sm', isWarning ? 'text-low-ink' : 'text-ink-muted')}>
              {detail}
            </dd>
          )}
        </div>
      ))}
    </dl>
  )
}
