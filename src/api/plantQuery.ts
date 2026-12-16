import { matchesSearch } from '@/lib/text'
import type { Sort } from '@/types/common'
import {
  CONTAINERS,
  PLANT_GROUPS,
  PLANT_STATUSES,
  type Plant,
  type PlantFilters,
  type PlantSortField,
} from '@/types/plant'
import { sortItems, type SortSelectors } from './listUtils'

const SORT_SELECTORS: SortSelectors<Plant, PlantSortField> = {
  namePl: ({ namePl, cultivar }) => `${namePl} ${cultivar ?? ''}`,
  nameLatin: ({ nameLatin, cultivar }) => `${nameLatin} ${cultivar ?? ''}`,
  sku: ({ sku }) => sku,
  ean: ({ ean }) => ean,
  group: ({ group }) => PLANT_GROUPS.indexOf(group),
  container: ({ container }) => CONTAINERS.indexOf(container),
  priceNet: ({ priceNet }) => priceNet,
  priceGross: ({ priceGross }) => priceGross,
  priceWholesale: ({ priceWholesale }) => priceWholesale,
  available: ({ stock }) => stock.available,
  reserved: ({ stock }) => stock.reserved,
  total: ({ stock }) => stock.total,
  status: ({ status }) => PLANT_STATUSES.indexOf(status),
}

export function filterPlants(plants: readonly Plant[], filters: PlantFilters): Plant[] {
  const { search, group, container, status, locationId, priceFrom, priceTo, onlyAvailable } = filters

  return plants.filter(
    (plant) =>
      (!group || plant.group === group) &&
      (!container || plant.container === container) &&
      (!status || plant.status === status) &&
      (!locationId || plant.locations.some((location) => location.locationId === locationId)) &&
      (priceFrom === undefined || plant.priceNet >= priceFrom) &&
      (priceTo === undefined || plant.priceNet <= priceTo) &&
      (!onlyAvailable || plant.stock.available > 0) &&
      (!search ||
        matchesSearch(search, [
          plant.namePl,
          plant.nameLatin,
          plant.cultivar,
          plant.ean,
          plant.sku,
        ])),
  )
}

export function sortPlants(plants: readonly Plant[], sort?: Sort<PlantSortField>): Plant[] {
  return sortItems(plants, sort, SORT_SELECTORS)
}
