import { PlantName } from '@/components/PlantName'
import { PlantStatusBadge } from '@/components/StatusBadge'
import { stockTextClass } from '@/components/stockStyles'
import { cn } from '@/lib/cn'
import { formatMoney, formatNumber } from '@/lib/format'
import { CONTAINER_LABELS } from '@/lib/labels'
import type { Plant } from '@/types/plant'

/** Roślina na liście na wąskim ekranie. */
export function PlantCard({ plant }: { plant: Plant }) {
  return (
    <div className="flex flex-col gap-3">
      <PlantName plant={plant} withIcon />
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>
          {CONTAINER_LABELS[plant.container]}, {plant.size}
        </span>
        <PlantStatusBadge status={plant.status} />
      </div>
      <div className="flex items-baseline justify-between gap-2 border-t border-line pt-3 tabular-nums">
        <span className={cn('text-sm', stockTextClass(plant.status))}>
          {formatNumber(plant.stock.available)} szt. dostępnych
        </span>
        <span className="font-semibold">{formatMoney(plant.priceNet)} netto</span>
      </div>
    </div>
  )
}
