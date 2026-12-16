import { db } from '@/mocks/db'
import type { Paginated, Sort } from '@/types/common'
import type { Plant, PlantFilters, PlantListParams, PlantSortField } from '@/types/plant'
import { delay } from './delay'
import { NotFoundError } from './errors'
import { paginate } from './listUtils'
import { filterPlants, sortPlants } from './plantQuery'

export async function getPlants(params: PlantListParams): Promise<Paginated<Plant>> {
  await delay()
  return paginate(sortPlants(filterPlants(db.plants, params), params.sort), params)
}

/** Wszystkie pasujące rośliny bez podziału na strony, na potrzeby eksportu. */
export async function getAllPlants(
  filters: PlantFilters,
  sort?: Sort<PlantSortField>,
): Promise<Plant[]> {
  await delay()
  return sortPlants(filterPlants(db.plants, filters), sort)
}

export async function getPlant(id: string): Promise<Plant> {
  await delay()
  const plant = db.plants.find((candidate) => candidate.id === id)
  if (!plant) throw new NotFoundError(`Nie ma rośliny o identyfikatorze ${id}`)
  return plant
}
