import type { IsoDate, ListParams } from './common'
import type { PlantSummary } from './plant'

export const RESERVATION_STATUSES = [
  'nowa',
  'potwierdzona',
  'w-kompletacji',
  'wydana',
  'anulowana',
] as const
export type ReservationStatus = (typeof RESERVATION_STATUSES)[number]

/** Rezerwacje, które blokują towar i czekają na odbiór. */
export const OPEN_RESERVATION_STATUSES: readonly ReservationStatus[] = [
  'nowa',
  'potwierdzona',
  'w-kompletacji',
]

export interface ReservationItem {
  plant: PlantSummary
  quantity: number
  /** Cena netto za sztukę z dnia rezerwacji. */
  unitPrice: number
  value: number
}

export interface Reservation {
  id: string
  number: string
  customer: { id: string; name: string }
  salesperson: { id: string; name: string }
  createdAt: IsoDate
  pickupDate: IsoDate
  items: ReservationItem[]
  /** Suma pozycji netto. */
  value: number
  status: ReservationStatus
  notes: string | null
}

export const RESERVATION_SORT_FIELDS = [
  'number',
  'customer',
  'salesperson',
  'createdAt',
  'pickupDate',
  'value',
  'status',
] as const
export type ReservationSortField = (typeof RESERVATION_SORT_FIELDS)[number]

export interface ReservationFilters {
  status?: ReservationStatus
  customerId?: string
  salespersonId?: string
  /** Zakres terminu odbioru, obie granice włącznie. */
  pickupFrom?: IsoDate
  pickupTo?: IsoDate
  /** Tylko rezerwacje zawierające tę roślinę. */
  plantId?: string
}

export type ReservationListParams = ReservationFilters & ListParams<ReservationSortField>
