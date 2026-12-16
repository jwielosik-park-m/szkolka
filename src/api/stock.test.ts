import { describe, expect, it } from 'vitest'
import { buildPlant } from '@/test/fixtures'
import type { Location } from '@/types/stock'
import { groupStockByLocation } from './stock'

const LOCATIONS: Location[] = [
  { id: 'kwatera-a1', name: 'Kwatera A1', type: 'kwatera' },
  { id: 'tunel-1', name: 'Tunel 1', type: 'tunel' },
]
const PLANTS = [
  buildPlant({
    id: 'split',
    status: 'niski-stan',
    locations: [
      { locationId: 'kwatera-a1', locationName: 'Kwatera A1', total: 30, reserved: 10 },
      { locationId: 'tunel-1', locationName: 'Tunel 1', total: 20, reserved: 0 },
    ],
  }),
  buildPlant({ id: 'single' }),
]

describe('groupStockByLocation', () => {
  it('liczy w lokalizacji tylko sztuki, które w niej stoją', () => {
    const [bed, tunnel] = groupStockByLocation(LOCATIONS, PLANTS, {})
    expect(bed).toMatchObject({ total: 130, reserved: 30, available: 100, lowStockCount: 1 })
    expect(tunnel).toMatchObject({ total: 20, reserved: 0, available: 20, lowStockCount: 1 })
  })

  it('filtruje typ lokalizacji', () => {
    const result = groupStockByLocation(LOCATIONS, PLANTS, { type: 'tunel' })
    expect(result.map(({ location }) => location.id)).toEqual(['tunel-1'])
  })

  it('pokazuje tylko niskie stany', () => {
    const result = groupStockByLocation(LOCATIONS, PLANTS, { onlyLow: true })
    expect(result.flatMap(({ items }) => items.map(({ plant }) => plant.id))).toEqual([
      'split',
      'split',
    ])
  })

  it('przy wyszukiwaniu pomija lokalizacje bez trafień', () => {
    expect(groupStockByLocation(LOCATIONS, PLANTS, { search: 'lawenda' })).toEqual([])
  })
})
