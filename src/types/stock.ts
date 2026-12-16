import type { PlantStatus, PlantSummary } from './plant'

export const LOCATION_TYPES = ['kwatera', 'pole', 'tunel'] as const
export type LocationType = (typeof LOCATION_TYPES)[number]

export interface Location {
  id: string
  name: string
  type: LocationType
}

export interface LocationStockItem {
  plant: PlantSummary
  /** Status całej pozycji katalogowej, liczony ze wszystkich lokalizacji. */
  status: PlantStatus
  total: number
  reserved: number
  available: number
}

export interface LocationStock {
  location: Location
  items: LocationStockItem[]
  total: number
  reserved: number
  available: number
  /** Ile pozycji w tej lokalizacji ma status „niski stan” lub „brak”. */
  lowStockCount: number
}

export interface StockFilters {
  type?: LocationType
  search?: string
  onlyLow?: boolean
}
