import { PlantName } from '@/components/PlantName'
import { Table, type TableColumn } from '@/components/ui/Table'
import { formatMoney, formatNumber } from '@/lib/format'
import { CONTAINER_LABELS } from '@/lib/labels'
import type { TopPlant } from '@/types/report'

const COLUMNS: Array<TableColumn<TopPlant>> = [
  { id: 'plant', header: 'Roślina', cell: ({ plant }) => <PlantName plant={plant} withIcon /> },
  {
    id: 'container',
    header: 'Pojemnik',
    cell: ({ plant }) => `${CONTAINER_LABELS[plant.container]}, ${plant.size}`,
  },
  {
    id: 'quantity',
    header: 'Sprzedano sztuk',
    align: 'right',
    cell: ({ quantity }) => formatNumber(quantity),
  },
  {
    id: 'value',
    header: 'Wartość netto',
    align: 'right',
    cell: ({ value }) => <span className="font-semibold">{formatMoney(value)}</span>,
  },
]

export function TopPlantsTable({ plants }: { plants: TopPlant[] }) {
  return (
    <Table
      caption="Dziesięć roślin o najwyższej wartości sprzedaży"
      columns={COLUMNS}
      items={plants}
      getItemId={({ plant }) => plant.id}
      renderCard={({ plant, quantity, value }) => (
        <div className="flex flex-col gap-2">
          <PlantName plant={plant} withIcon />
          <div className="flex justify-between gap-3 text-sm tabular-nums">
            <span>
              {CONTAINER_LABELS[plant.container]}, {formatNumber(quantity)} szt.
            </span>
            <span className="font-semibold">{formatMoney(value)}</span>
          </div>
        </div>
      )}
    />
  )
}
