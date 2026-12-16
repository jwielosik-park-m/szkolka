import { describe, expect, it } from 'vitest'
import { buildPlant, buildReservation } from '@/test/fixtures'
import type { SaleRecord } from '@/types/report'
import {
  getLowStockPlants,
  getPlantRotation,
  getSalesByGroup,
  getSalesByMonth,
  getTopPlants,
  reservationsInRange,
  salesInRange,
} from './reportQuery'

const thuja = buildPlant({ id: 'thuja', group: 'iglaste' })
const lavender = buildPlant({
  id: 'lavender',
  group: 'byliny',
  stock: { total: 0, reserved: 0, available: 0, minimum: 50 },
  status: 'brak',
})
const PLANTS = [thuja, lavender]

const SALES: SaleRecord[] = [
  { plantId: 'thuja', date: '2026-01-31', quantity: 50, value: 1000 },
  { plantId: 'thuja', date: '2026-03-01', quantity: 100, value: 2000 },
  { plantId: 'lavender', date: '2026-03-31', quantity: 500, value: 2500 },
]

describe('raporty', () => {
  it('okres obejmuje obie daty graniczne', () => {
    const range = { from: '2026-03-01', to: '2026-03-31' }
    expect(salesInRange(SALES, range)).toHaveLength(2)
  })

  it('pomija rezerwacje anulowane', () => {
    const reservations = [
      buildReservation({ id: '1' }),
      buildReservation({ id: '2', status: 'anulowana' }),
    ]
    const result = reservationsInRange(reservations, { from: '2026-03-01', to: '2026-03-31' })
    expect(result.map(({ id }) => id)).toEqual(['1'])
  })

  it('miesiąc bez sprzedaży ma wartość 0', () => {
    expect(getSalesByMonth(SALES, { from: '2026-01-01', to: '2026-03-31' })).toEqual([
      { month: '2026-01', value: 1000 },
      { month: '2026-02', value: 0 },
      { month: '2026-03', value: 4500 },
    ])
  })

  it('sumuje sprzedaż i rezerwacje w grupach', () => {
    const groups = getSalesByGroup(PLANTS, SALES, [buildReservation()])
    expect(groups).toHaveLength(6)
    expect(groups.find(({ group }) => group === 'iglaste')).toEqual({
      group: 'iglaste',
      salesValue: 3000,
      soldQuantity: 150,
      reservationsValue: 265.2,
    })
  })

  it('ranking układa według wartości, nie liczby sztuk', () => {
    expect(getTopPlants(PLANTS, SALES).map(({ plant }) => plant.id)).toEqual(['thuja', 'lavender'])
  })

  it('rotacja to sprzedaż podzielona przez stan, a bez stanu jej nie ma', () => {
    expect(getPlantRotation(PLANTS, SALES).map(({ rotation }) => rotation)).toEqual([1.5, null])
  })

  it('niskie stany zaczyna od najpilniejszych', () => {
    const low = buildPlant({
      id: 'low',
      status: 'niski-stan',
      stock: { total: 10, reserved: 0, available: 10, minimum: 50 },
    })
    expect(getLowStockPlants([low, thuja, lavender]).map(({ id }) => id)).toEqual([
      'lavender',
      'low',
    ])
  })
})
