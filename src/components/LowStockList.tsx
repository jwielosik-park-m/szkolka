import { formatNumber } from '@/lib/format'
import { CONTAINER_LABELS } from '@/lib/labels'
import type { Plant } from '@/types/plant'
import { PlantName } from './PlantName'
import { PlantStatusBadge } from './StatusBadge'
import { stockTextClass } from './stockStyles'

/** Pozycje poniżej stanu minimalnego, od najpilniejszych. */
export function LowStockList({ plants }: { plants: Plant[] }) {
  if (plants.length === 0) {
    return <p className="text-ink-muted">Wszystkie pozycje mają stan powyżej minimum.</p>
  }

  return (
    <ul>
      {plants.map((plant) => (
        <li
          key={plant.id}
          className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0"
        >
          <div className="min-w-0 flex-1 basis-56">
            <PlantName plant={plant} withIcon />
          </div>
          <span className="text-sm tabular-nums">
            {CONTAINER_LABELS[plant.container]}:{' '}
            <span className={stockTextClass(plant.status)}>
              {formatNumber(plant.stock.available)}
            </span>{' '}
            z minimum {formatNumber(plant.stock.minimum)}
          </span>
          <PlantStatusBadge status={plant.status} />
        </li>
      ))}
    </ul>
  )
}
