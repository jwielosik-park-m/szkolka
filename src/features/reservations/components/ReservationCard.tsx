import { Link } from 'react-router'
import { ReservationStatusBadge } from '@/components/StatusBadge'
import { formatMoney } from '@/lib/format'
import type { Reservation } from '@/types/reservation'
import { PickupDate } from './PickupDate'

/** Rezerwacja na liście na wąskim ekranie. */
export function ReservationCard({ reservation }: { reservation: Reservation }) {
  const { id, number, customer, salesperson, pickupDate, status, value } = reservation
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <Link to={`/rezerwacje/${id}`} className="rounded-sm font-semibold hover:underline">
            {number}
          </Link>
          <span className="text-sm">{customer.name}</span>
          <span className="text-xs text-ink-muted">Prowadzi {salesperson.name}</span>
        </div>
        <ReservationStatusBadge status={status} />
      </div>
      <div className="flex items-end justify-between gap-3 border-t border-line pt-3 text-sm">
        <PickupDate pickupDate={pickupDate} status={status} />
        <span className="font-semibold tabular-nums">{formatMoney(value)} netto</span>
      </div>
    </div>
  )
}
