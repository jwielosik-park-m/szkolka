import type { Plant, PlantSummary } from '@/types/plant'

export function toPlantSummary(plant: PlantSummary): PlantSummary {
  const { id, sku, namePl, nameLatin, cultivar, group, container, size } = plant
  return { id, sku, namePl, nameLatin, cultivar, group, container, size }
}

export function isLowStock(plant: Pick<Plant, 'status'>): boolean {
  return plant.status === 'niski-stan' || plant.status === 'brak'
}
