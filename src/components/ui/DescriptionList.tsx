import type { ReactNode } from 'react'

export interface DescriptionItem {
  label: string
  value: ReactNode
}

/** Pary „nazwa: wartość” na stronach szczegółów. */
export function DescriptionList({ items }: { items: DescriptionItem[] }) {
  return (
    <dl className="flex flex-col">
      {items.map(({ label, value }) => (
        <div
          key={label}
          className="flex items-baseline justify-between gap-6 border-t border-line py-2 first:border-t-0"
        >
          <dt className="text-sm text-ink-muted">{label}</dt>
          <dd className="text-right font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
