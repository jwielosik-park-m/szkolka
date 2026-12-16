import { differenceInCalendarDays, parseISO } from 'date-fns'
import { formatDate } from '@/lib/format'
import { formatCount } from '@/lib/plural'
import { OPEN_RESERVATION_STATUSES, type Reservation } from '@/types/reservation'

const DAYS = ['dzień', 'dni', 'dni'] as const

function describeDistance(daysLeft: number): string {
  if (daysLeft === 0) return 'dzisiaj'
  if (daysLeft === 1) return 'jutro'
  return daysLeft > 0
    ? `za ${formatCount(daysLeft, DAYS)}`
    : `${formatCount(-daysLeft, DAYS)} po terminie`
}

type PickupDateProps = Pick<Reservation, 'pickupDate' | 'status'>

/** Termin odbioru. Przy otwartych rezerwacjach także czas, jaki pozostał. */
export function PickupDate({ pickupDate, status }: PickupDateProps) {
  const daysLeft = differenceInCalendarDays(parseISO(pickupDate), new Date())

  return (
    <span className="flex flex-col whitespace-nowrap tabular-nums">
      {formatDate(pickupDate)}
      {OPEN_RESERVATION_STATUSES.includes(status) && (
        <span className={daysLeft < 0 ? 'text-xs font-semibold text-out-ink' : 'text-xs text-ink-muted'}>
          {describeDistance(daysLeft)}
        </span>
      )}
    </span>
  )
}
