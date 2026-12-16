import { db } from '@/mocks/db'
import type { Paginated } from '@/types/common'
import type { Reservation, ReservationListParams } from '@/types/reservation'
import { delay } from './delay'
import { NotFoundError } from './errors'
import { paginate } from './listUtils'
import { filterReservations, sortReservations } from './reservationQuery'

export async function getReservations(
  params: ReservationListParams,
): Promise<Paginated<Reservation>> {
  await delay()
  return paginate(
    sortReservations(filterReservations(db.reservations, params), params.sort),
    params,
  )
}

export async function getReservation(id: string): Promise<Reservation> {
  await delay()
  const reservation = db.reservations.find((candidate) => candidate.id === id)
  if (!reservation) throw new NotFoundError(`Nie ma rezerwacji o identyfikatorze ${id}`)
  return reservation
}
