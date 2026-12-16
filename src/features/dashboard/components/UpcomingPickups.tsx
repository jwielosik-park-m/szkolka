import { Link } from 'react-router'
import { ReservationStatusBadge } from '@/components/StatusBadge'
import { PickupDate } from '@/features/reservations/components/PickupDate'
import type { Reservation } from '@/types/reservation'

export function UpcomingPickups({ reservations }: { reservations: Reservation[] }) {
  if (reservations.length === 0) {
    return <p className="text-ink-muted">Żadna rezerwacja nie czeka na odbiór.</p>
  }

  return (
    <ul>
      {reservations.map(({ id, number, customer, pickupDate, status }) => (
        <li
          key={id}
          className="flex items-start justify-between gap-4 border-t border-line py-3 first:border-t-0 first:pt-0 last:pb-0"
        >
          <div className="flex min-w-0 flex-col items-start gap-1">
            <Link
              to={`/rezerwacje/${id}`}
              className="rounded-sm font-semibold hover:text-leaf-700 hover:underline"
            >
              {customer.name}
            </Link>
            <span className="text-sm text-ink-muted">{number}</span>
            <ReservationStatusBadge status={status} />
          </div>
          <span className="shrink-0 text-right text-sm">
            <PickupDate pickupDate={pickupDate} status={status} />
          </span>
        </li>
      ))}
    </ul>
  )
}
