import type { Sort } from '@/types/common'
import {
  RESERVATION_STATUSES,
  type Reservation,
  type ReservationFilters,
  type ReservationSortField,
} from '@/types/reservation'
import { sortItems, type SortSelectors } from './listUtils'

const SORT_SELECTORS: SortSelectors<Reservation, ReservationSortField> = {
  number: ({ number }) => number,
  customer: ({ customer }) => customer.name,
  salesperson: ({ salesperson }) => salesperson.name,
  createdAt: ({ createdAt }) => createdAt,
  pickupDate: ({ pickupDate }) => pickupDate,
  value: ({ value }) => value,
  status: ({ status }) => RESERVATION_STATUSES.indexOf(status),
}

export function filterReservations(
  reservations: readonly Reservation[],
  { status, customerId, salespersonId, pickupFrom, pickupTo, plantId }: ReservationFilters,
): Reservation[] {
  // Daty w formacie yyyy-MM-dd porównują się poprawnie jako tekst.
  return reservations.filter(
    (reservation) =>
      (!status || reservation.status === status) &&
      (!customerId || reservation.customer.id === customerId) &&
      (!salespersonId || reservation.salesperson.id === salespersonId) &&
      (!pickupFrom || reservation.pickupDate >= pickupFrom) &&
      (!pickupTo || reservation.pickupDate <= pickupTo) &&
      (!plantId || reservation.items.some(({ plant }) => plant.id === plantId)),
  )
}

export function sortReservations(
  reservations: readonly Reservation[],
  sort?: Sort<ReservationSortField>,
): Reservation[] {
  return sortItems(reservations, sort, SORT_SELECTORS)
}
