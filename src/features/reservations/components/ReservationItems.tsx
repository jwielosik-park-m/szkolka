import { PlantName } from '@/components/PlantName'
import { Card } from '@/components/ui/Card'
import { Table, type TableColumn } from '@/components/ui/Table'
import { formatMoney, formatNumber } from '@/lib/format'
import { CONTAINER_LABELS } from '@/lib/labels'
import { grossFromNet, sumBy } from '@/lib/money'
import type { Reservation, ReservationItem } from '@/types/reservation'

const COLUMNS: Array<TableColumn<ReservationItem>> = [
  { id: 'plant', header: 'Roślina', cell: ({ plant }) => <PlantName plant={plant} withIcon /> },
  {
    id: 'container',
    header: 'Pojemnik',
    cell: ({ plant }) => `${CONTAINER_LABELS[plant.container]}, ${plant.size}`,
  },
  {
    id: 'quantity',
    header: 'Ilość',
    align: 'right',
    cell: ({ quantity }) => formatNumber(quantity),
  },
  {
    id: 'unitPrice',
    header: 'Cena netto',
    align: 'right',
    cell: ({ unitPrice }) => formatMoney(unitPrice),
  },
  {
    id: 'value',
    header: 'Wartość netto',
    align: 'right',
    cell: ({ value }) => <span className="font-semibold">{formatMoney(value)}</span>,
  },
]

export function ReservationItems({ items, value }: Pick<Reservation, 'items' | 'value'>) {
  const totals = [
    { label: 'Sztuk razem', value: formatNumber(sumBy(items, ({ quantity }) => quantity)) },
    { label: 'Wartość netto', value: formatMoney(value) },
    { label: 'Wartość brutto', value: formatMoney(grossFromNet(value)) },
  ]

  return (
    <Card title="Pozycje">
      <Table
        caption="Pozycje rezerwacji"
        columns={COLUMNS}
        items={items}
        getItemId={({ plant }) => plant.id}
        renderCard={(item) => <ReservationItemCard item={item} />}
      />
      <dl className="mt-4 flex flex-wrap justify-end gap-x-10 gap-y-3">
        {totals.map((total) => (
          <div key={total.label} className="text-right">
            <dt className="text-sm text-ink-muted">{total.label}</dt>
            <dd className="font-display text-xl font-semibold tabular-nums">{total.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

function ReservationItemCard({ item }: { item: ReservationItem }) {
  return (
    <div className="flex flex-col gap-3">
      <PlantName plant={item.plant} withIcon />
      <div className="flex items-baseline justify-between gap-3 text-sm tabular-nums">
        <span>
          {formatNumber(item.quantity)} × {formatMoney(item.unitPrice)}
        </span>
        <span className="font-semibold">{formatMoney(item.value)}</span>
      </div>
    </div>
  )
}
