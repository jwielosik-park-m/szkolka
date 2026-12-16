import type { TooltipContentProps } from 'recharts'
import { formatMoney } from '@/lib/format'

/** Dymek wykresów z kwotami: najpierw wartość, potem nazwa serii. */
export function ChartTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || payload.length === 0) return null

  return (
    <div className="rounded-control border border-line bg-surface px-3 py-2 text-sm shadow-overlay">
      <p className="mb-1 text-ink-muted">{label}</p>
      <ul className="flex flex-col gap-0.5">
        {payload.map((entry) => (
          <li key={String(entry.name)} className="flex items-center gap-2">
            <span
              aria-hidden
              className="h-0.5 w-3 shrink-0"
              style={{ backgroundColor: entry.color }}
            />
            <span className="font-semibold tabular-nums">{formatMoney(Number(entry.value))}</span>
            <span className="text-ink-muted">{entry.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
