import { Link } from 'react-router'
import { ReservationStatusBadge } from '@/components/StatusBadge'
import { Card } from '@/components/ui/Card'
import { QueryContent } from '@/components/ui/QueryContent'
import { ListSkeleton } from '@/components/ui/Skeleton'
import { formatDate, formatNumber } from '@/lib/format'
import { sumBy } from '@/lib/money'
import type { Reservation } from '@/types/reservation'
import { usePlantReservations } from '../hooks/usePlantQueries'

const quantityOf = (plantId: string, { items }: Reservation) =>
  sumBy(
    items.filter(({ plant }) => plant.id === plantId),
    ({ quantity }) => quantity,
  )

export function PlantReservationsCard({ plantId }: { plantId: string }) {
  const reservations = usePlantReservations(plantId)

  return (
    <Card title="Rezerwacje tej rośliny" className="lg:col-span-2">
      <QueryContent query={reservations} loading={<ListSkeleton rows={3} />}>
        {({ items }) =>
          items.length === 0 ? (
            <p className="text-ink-muted">Nikt jeszcze nie zarezerwował tej rośliny.</p>
          ) : (
            <ul>
              {items.map((reservation) => (
                <li
                  key={reservation.id}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line py-3 first:border-t-0"
                >
                  <div className="flex min-w-0 flex-1 basis-56 flex-col">
                    <Link
                      to={`/rezerwacje/${reservation.id}`}
                      className="rounded-sm font-semibold hover:text-leaf-700 hover:underline"
                    >
                      {reservation.number}
                    </Link>
                    <span className="text-sm text-ink-muted">{reservation.customer.name}</span>
                  </div>
                  <span className="text-sm tabular-nums">
                    Odbiór {formatDate(reservation.pickupDate)}
                  </span>
                  <span className="min-w-16 text-right font-semibold tabular-nums">
                    {formatNumber(quantityOf(plantId, reservation))} szt.
                  </span>
                  <ReservationStatusBadge status={reservation.status} />
                </li>
              ))}
            </ul>
          )
        }
      </QueryContent>
    </Card>
  )
}
