import { ChevronRight, TriangleAlert } from 'lucide-react'
import { PlantName } from '@/components/PlantName'
import { PlantStatusBadge } from '@/components/StatusBadge'
import { StockBar } from '@/components/StockBar'
import { stockRowClass, stockTextClass } from '@/components/stockStyles'
import { Badge } from '@/components/ui/Badge'
import { Table, type TableColumn } from '@/components/ui/Table'
import { formatNumber } from '@/lib/format'
import { CONTAINER_LABELS } from '@/lib/labels'
import { formatCount } from '@/lib/plural'
import type { LocationStock, LocationStockItem } from '@/types/stock'

const COLUMNS: Array<TableColumn<LocationStockItem>> = [
  { id: 'plant', header: 'Roślina', cell: ({ plant }) => <PlantName plant={plant} /> },
  {
    id: 'container',
    header: 'Pojemnik',
    cell: ({ plant }) => `${CONTAINER_LABELS[plant.container]}, ${plant.size}`,
  },
  {
    id: 'available',
    header: 'Dostępne',
    align: 'right',
    cell: ({ available, status }) => (
      <span className={stockTextClass(status)}>{formatNumber(available)}</span>
    ),
  },
  {
    id: 'reserved',
    header: 'Zarezerwowane',
    align: 'right',
    cell: ({ reserved }) => formatNumber(reserved),
  },
  { id: 'total', header: 'Razem', align: 'right', cell: ({ total }) => formatNumber(total) },
  {
    id: 'status',
    header: 'Status pozycji',
    cell: ({ status }) => <PlantStatusBadge status={status} />,
  },
]

interface LocationSectionProps {
  stock: LocationStock
  defaultOpen: boolean
}

/** Jedna kwatera, pole albo tunel. Podsumowanie widać zawsze, rośliny po rozwinięciu. */
export function LocationSection({ stock, defaultOpen }: LocationSectionProps) {
  const { location, items, available, reserved, lowStockCount } = stock

  return (
    <details open={defaultOpen} className="group rounded-card border border-line bg-surface">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-5 gap-y-3 rounded-card p-4 hover:bg-leaf-50 [&::-webkit-details-marker]:hidden">
        <span className="flex min-w-0 flex-1 basis-52 items-center gap-2">
          <ChevronRight
            aria-hidden
            className="size-5 shrink-0 text-ink-muted transition-transform group-open:rotate-90"
          />
          <span className="flex flex-col">
            <span className="font-display text-lg font-semibold">{location.name}</span>
            <span className="text-sm text-ink-muted">
              {formatCount(items.length, ['pozycja', 'pozycje', 'pozycji'])}
            </span>
          </span>
        </span>
        {lowStockCount > 0 && (
          <Badge tone="low" icon={TriangleAlert}>
            {`Niskie stany: ${lowStockCount}`}
          </Badge>
        )}
        <span className="flex w-full flex-col gap-1.5 sm:w-72">
          <span className="flex justify-between gap-3 text-sm tabular-nums">
            <span>
              <b className="font-semibold">{formatNumber(available)}</b> dostępnych
            </span>
            <span className="text-ink-muted">{formatNumber(reserved)} zarez.</span>
          </span>
          <StockBar available={available} reserved={reserved} />
        </span>
      </summary>
      <div className="border-t border-line p-3 sm:p-4">
        {items.length === 0 ? (
          <p className="text-ink-muted">W tej lokalizacji nie stoi teraz żadna roślina.</p>
        ) : (
          <Table
            caption={`Rośliny w lokalizacji ${location.name}`}
            columns={COLUMNS}
            items={items}
            getItemId={({ plant }) => plant.id}
            rowClassName={({ status }) => stockRowClass(status)}
            renderCard={(item) => <LocationItemCard item={item} />}
          />
        )}
      </div>
    </details>
  )
}

function LocationItemCard({ item }: { item: LocationStockItem }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start justify-between gap-3">
        <PlantName plant={item.plant} />
        <PlantStatusBadge status={item.status} />
      </div>
      <p className="text-sm tabular-nums">
        <span className={stockTextClass(item.status)}>{formatNumber(item.available)} dostępnych</span>
        , {formatNumber(item.reserved)} zarezerwowanych
      </p>
    </div>
  )
}
