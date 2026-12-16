import { useState } from 'react'
import { PlantName } from '@/components/PlantName'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Table, type TableColumn } from '@/components/ui/Table'
import { formatNumber } from '@/lib/format'
import { CONTAINER_LABELS } from '@/lib/labels'
import type { PlantRotation } from '@/types/report'

const VISIBLE_COUNT = 10

const formatRotation = (rotation: number | null) =>
  rotation === null ? 'brak stanu' : `${formatNumber(rotation)}×`

const COLUMNS: Array<TableColumn<PlantRotation>> = [
  { id: 'plant', header: 'Roślina', cell: ({ plant }) => <PlantName plant={plant} /> },
  { id: 'container', header: 'Pojemnik', cell: ({ plant }) => CONTAINER_LABELS[plant.container] },
  {
    id: 'sold',
    header: 'Sprzedano',
    align: 'right',
    cell: ({ soldQuantity }) => formatNumber(soldQuantity),
  },
  { id: 'stock', header: 'Na stanie', align: 'right', cell: ({ stock }) => formatNumber(stock) },
  {
    id: 'rotation',
    header: 'Rotacja',
    align: 'right',
    cell: ({ rotation }) => <span className="font-semibold">{formatRotation(rotation)}</span>,
  },
]

type Order = 'fastest' | 'slowest'

/** Dane przychodzą od najszybciej rotujących. Pozycje bez stanu nie mają rotacji, więc ich tu nie ma. */
function selectPlants(rotation: PlantRotation[], order: Order): PlantRotation[] {
  const inStock = rotation.filter((item) => item.rotation !== null)
  return order === 'fastest'
    ? inStock.slice(0, VISIBLE_COUNT)
    : inStock.slice(-VISIBLE_COUNT).reverse()
}

export function RotationCard({ rotation }: { rotation: PlantRotation[] }) {
  const [order, setOrder] = useState<Order>('slowest')

  return (
    <Card
      title="Rotacja"
      action={
        <div role="group" aria-label="Kolejność" className="flex gap-1">
          <OrderButton isActive={order === 'slowest'} onClick={() => setOrder('slowest')}>
            Najwolniej
          </OrderButton>
          <OrderButton isActive={order === 'fastest'} onClick={() => setOrder('fastest')}>
            Najszybciej
          </OrderButton>
        </div>
      }
    >
      <p className="mb-4 max-w-prose text-sm text-ink-muted">
        Ile razy w wybranym okresie sprzedano tyle sztuk, ile jest teraz na stanie. Niska rotacja
        oznacza, że towar zalega.
      </p>
      <Table
        caption="Rotacja roślin"
        columns={COLUMNS}
        items={selectPlants(rotation, order)}
        getItemId={({ plant }) => plant.id}
        renderCard={(item) => (
          <div className="flex flex-col gap-2">
            <PlantName plant={item.plant} />
            <div className="flex justify-between gap-3 text-sm tabular-nums">
              <span>
                Sprzedano {formatNumber(item.soldQuantity)}, na stanie {formatNumber(item.stock)}
              </span>
              <span className="font-semibold">{formatRotation(item.rotation)}</span>
            </div>
          </div>
        )}
      />
    </Card>
  )
}

interface OrderButtonProps {
  isActive: boolean
  onClick: () => void
  children: string
}

function OrderButton({ isActive, onClick, children }: OrderButtonProps) {
  return (
    <Button
      size="sm"
      variant={isActive ? 'primary' : 'ghost'}
      aria-pressed={isActive}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}
