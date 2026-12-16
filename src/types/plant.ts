import type { ListParams } from './common'

// Kolejność w tablicach jest kolejnością w filtrach i przy sortowaniu.
export const PLANT_GROUPS = [
  'drzewa-lisciaste',
  'iglaste',
  'krzewy-lisciaste',
  'byliny',
  'pnacza',
  'trawy',
] as const
export type PlantGroup = (typeof PLANT_GROUPS)[number]

export const CONTAINERS = ['P9', 'C2', 'C3', 'C5', 'C10', 'C25', 'balot', 'goly-korzen'] as const
export type Container = (typeof CONTAINERS)[number]

export const PLANT_STATUSES = ['dostepna', 'niski-stan', 'brak', 'w-produkcji'] as const
export type PlantStatus = (typeof PLANT_STATUSES)[number]

export type PlantForm =
  | 'krzew'
  | 'pienna'
  | 'kolumnowa'
  | 'stożkowa'
  | 'kulista'
  | 'płożąca'
  | 'wielopniowa'
  | 'pnąca'
  | 'kępiasta'
  | 'naturalna'

export interface StockLevels {
  /** Wszystkie sztuki na stanie, razem z zarezerwowanymi. */
  total: number
  reserved: number
  /** total − reserved */
  available: number
  minimum: number
}

export interface PlantLocationStock {
  locationId: string
  locationName: string
  total: number
  reserved: number
}

export interface Plant {
  id: string
  ean: string
  sku: string
  namePl: string
  /** Rodzaj i gatunek, bez odmiany. */
  nameLatin: string
  cultivar: string | null
  group: PlantGroup
  container: Container
  /** Wysokość lub obwód pnia, np. „40–60 cm” albo „8–10 cm obw.”. */
  size: string
  form: PlantForm
  /** Ceny w złotych za sztukę. Cena hurtowa jest netto. */
  priceNet: number
  priceGross: number
  priceWholesale: number
  vatRate: number
  stock: StockLevels
  locations: PlantLocationStock[]
  season: string
  status: PlantStatus
}

/** Skrót danych rośliny osadzany w rezerwacjach i raportach. */
export type PlantSummary = Pick<
  Plant,
  'id' | 'sku' | 'namePl' | 'nameLatin' | 'cultivar' | 'group' | 'container' | 'size'
>

export const PLANT_SORT_FIELDS = [
  'namePl',
  'nameLatin',
  'sku',
  'ean',
  'group',
  'container',
  'priceNet',
  'priceGross',
  'priceWholesale',
  'available',
  'reserved',
  'total',
  'status',
] as const
export type PlantSortField = (typeof PLANT_SORT_FIELDS)[number]

export interface PlantFilters {
  /** Szuka w nazwie polskiej, łacińskiej, odmianie, EAN i SKU. */
  search?: string
  group?: PlantGroup
  container?: Container
  status?: PlantStatus
  locationId?: string
  /** Zakres ceny netto. */
  priceFrom?: number
  priceTo?: number
  onlyAvailable?: boolean
}

export type PlantListParams = PlantFilters & ListParams<PlantSortField>
