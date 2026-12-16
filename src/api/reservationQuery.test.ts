import { describe, expect, it } from 'vitest'
import { buildPlant, buildReservation } from '@/test/fixtures'
import type { ReservationFilters } from '@/types/reservation'
import { filterReservations, sortReservations } from './reservationQuery'

const march = buildReservation({ id: 'march', pickupDate: '2026-03-20', value: 900 })
const april = buildReservation({
  id: 'april',
  customer: { id: 'k-15', name: 'Krystyna Zalewska' },
  salesperson: { id: 'u-4', name: 'Tomasz Wilczek' },
  pickupDate: '2026-04-02',
  status: 'anulowana',
  items: [{ plant: buildPlant({ id: 'other' }), quantity: 1, unitPrice: 80, value: 80 }],
  value: 80,
})
const RESERVATIONS = [march, april]

const idsFor = (filters: ReservationFilters) =>
  filterReservations(RESERVATIONS, filters).map(({ id }) => id)

describe('filterReservations', () => {
  it.each<[string, ReservationFilters, string[]]>([
    ['brak filtrów', {}, ['march', 'april']],
    ['status', { status: 'anulowana' }, ['april']],
    ['klient', { customerId: 'k-01' }, ['march']],
    ['handlowiec', { salespersonId: 'u-4' }, ['april']],
    ['odbiór od, granica włącznie', { pickupFrom: '2026-04-02' }, ['april']],
    ['odbiór do, granica włącznie', { pickupTo: '2026-03-20' }, ['march']],
    ['zakres bez trafień', { pickupFrom: '2026-03-21', pickupTo: '2026-04-01' }, []],
    ['roślina', { plantId: 'other' }, ['april']],
    ['kilka naraz', { status: 'nowa', customerId: 'k-15' }, []],
  ])('filtruje: %s', (_name, filters, expected) => {
    expect(idsFor(filters)).toEqual(expected)
  })
})

describe('sortReservations', () => {
  it('sortuje wartość jak liczbę', () => {
    const sorted = sortReservations(RESERVATIONS, { field: 'value', direction: 'asc' })
    expect(sorted.map(({ value }) => value)).toEqual([80, 900])
  })

  it('sortuje termin odbioru malejąco', () => {
    const sorted = sortReservations(RESERVATIONS, { field: 'pickupDate', direction: 'desc' })
    expect(sorted.map(({ id }) => id)).toEqual(['april', 'march'])
  })

  it('sortuje status według etapu realizacji', () => {
    const sorted = sortReservations([april, march], { field: 'status', direction: 'asc' })
    expect(sorted.map(({ status }) => status)).toEqual(['nowa', 'anulowana'])
  })
})
