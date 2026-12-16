import { isLowStock, toPlantSummary } from '@/lib/plant'
import { sumBy } from '@/lib/money'
import { db } from '@/mocks/db'
import type { Plant } from '@/types/plant'
import type { Location, LocationStock, LocationStockItem, StockFilters } from '@/types/stock'
import { delay } from './delay'
import { filterPlants, sortPlants } from './plantQuery'

function toLocationItems(plants: readonly Plant[], locationId: string): LocationStockItem[] {
  return plants.flatMap((plant) =>
    plant.locations
      .filter((location) => location.locationId === locationId)
      .map(({ total, reserved }) => ({
        plant: toPlantSummary(plant),
        status: plant.status,
        total,
        reserved,
        available: total - reserved,
      })),
  )
}

export function groupStockByLocation(
  locations: readonly Location[],
  plants: readonly Plant[],
  { type, search, onlyLow }: StockFilters,
): LocationStock[] {
  const matchingPlants = sortPlants(
    filterPlants(plants, { search }).filter((plant) => !onlyLow || isLowStock(plant)),
    { field: 'namePl', direction: 'asc' },
  )
  const isNarrowed = Boolean(search) || Boolean(onlyLow)

  return locations
    .filter((location) => !type || location.type === type)
    .map((location) => {
      const items = toLocationItems(matchingPlants, location.id)
      return {
        location,
        items,
        total: sumBy(items, (item) => item.total),
        reserved: sumBy(items, (item) => item.reserved),
        available: sumBy(items, (item) => item.available),
        lowStockCount: items.filter(isLowStock).length,
      }
    })
    .filter(({ items }) => !isNarrowed || items.length > 0)
}

/** Stany w lokalizacjach. Przy wyszukiwaniu pomija lokalizacje bez pasujących roślin. */
export async function getStockByLocation(filters: StockFilters): Promise<LocationStock[]> {
  await delay()
  return groupStockByLocation(db.locations, db.plants, filters)
}

export async function getLocations(): Promise<Location[]> {
  await delay()
  return db.locations
}
