import { eanCheckDigit } from '@/lib/ean'
import { grossFromNet, PLANT_VAT_RATE, roundMoney, sumBy } from '@/lib/money'
import { normalizeText } from '@/lib/text'
import {
  PLANT_GROUPS,
  type Container,
  type Plant,
  type PlantGroup,
  type PlantLocationStock,
  type PlantStatus,
  type StockLevels,
} from '@/types/plant'
import { CONTAINER_PROFILES, getSeason } from './containerProfiles'
import { LOCATIONS } from './locations'
import { PLANT_CATALOG, type CatalogEntry, type CatalogVariant } from './plantCatalog'
import type { Random } from './random'

const EAN_PREFIX = '5900000'
const WHOLESALE_RATIO = 0.78

/** Roślina przed naniesieniem rezerwacji, więc bez stanu dostępnego i statusu. */
export interface PlantDraft extends Omit<Plant, 'stock' | 'status' | 'locations'> {
  total: number
  minimum: number
  isInProduction: boolean
  locations: Array<Omit<PlantLocationStock, 'reserved'>>
}

function createEan(index: number): string {
  const first12Digits = `${EAN_PREFIX}${String(10_000 + index * 37).padStart(5, '0')}`
  return `${first12Digits}${eanCheckDigit(first12Digits)}`
}

/** Thuja occidentalis 'Smaragd' C5 → THU-OCC-SMA-C5 */
function createSku({ nameLatin, cultivar }: CatalogEntry, container: Container): string {
  const [genus, species] = nameLatin.split(' ').filter((word) => word !== '×')
  const containerCode: Partial<Record<Container, string>> = { balot: 'BAL', 'goly-korzen': 'GK' }
  return [genus, species, cultivar]
    .filter((part) => part != null)
    .map((part) => normalizeText(part).slice(0, 3).toUpperCase())
    .concat(containerCode[container] ?? container)
    .join('-')
}

function roundToStep(value: number): number {
  if (value >= 100) return Math.round(value / 10) * 10
  if (value >= 20) return Math.round(value / 5) * 5
  return Math.max(1, Math.round(value))
}

type Supply = Pick<PlantDraft, 'total' | 'minimum' | 'isInProduction'>

function createSupply(container: Container, random: Random): Supply {
  const [min, max] = CONTAINER_PROFILES[container].stock
  const minimum = roundToStep(max * 0.15)
  const roll = random.next()

  if (roll < 0.05) return { total: 0, minimum, isInProduction: true }
  if (roll < 0.1) return { total: 0, minimum, isInProduction: false }
  if (roll < 0.24) {
    const total = random.int(Math.ceil(minimum * 0.2), Math.floor(minimum * 0.9))
    return { total, minimum, isInProduction: false }
  }
  const total = random.int(Math.max(min, Math.ceil(minimum * 1.6)), max)
  return { total, minimum, isInProduction: false }
}

function placeStock(container: Container, total: number, random: Random): PlantDraft['locations'] {
  const sites = LOCATIONS.filter(({ type }) => CONTAINER_PROFILES[container].sites.includes(type))
  const isSplit = total >= 20 && random.chance(0.4)
  const chosen = random.sample(sites, isSplit ? 2 : 1)
  const firstShare = isSplit ? Math.round(total * (0.55 + random.next() * 0.25)) : total

  return chosen.map(({ id, name }, index) => ({
    locationId: id,
    locationName: name,
    total: index === 0 ? firstShare : total - firstShare,
  }))
}

function createDraft(
  group: PlantGroup,
  entry: CatalogEntry,
  [container, size, priceNet]: CatalogVariant,
  index: number,
  random: Random,
): PlantDraft {
  const supply = createSupply(container, random)
  return {
    id: `r-${String(index).padStart(3, '0')}`,
    ean: createEan(index),
    sku: createSku(entry, container),
    namePl: entry.namePl,
    nameLatin: entry.nameLatin,
    cultivar: entry.cultivar,
    group,
    container,
    size,
    form: entry.form,
    priceNet,
    priceGross: grossFromNet(priceNet),
    priceWholesale: roundMoney(priceNet * WHOLESALE_RATIO),
    vatRate: PLANT_VAT_RATE,
    season: getSeason(container, group),
    ...supply,
    locations: placeStock(container, supply.total, random),
  }
}

export function createPlantDrafts(random: Random): PlantDraft[] {
  return PLANT_GROUPS.flatMap((group) =>
    PLANT_CATALOG[group].flatMap((entry) =>
      entry.variants.map((variant) => ({ group, entry, variant })),
    ),
  ).map(({ group, entry, variant }, index) =>
    createDraft(group, entry, variant, index + 1, random),
  )
}

function getStatus({ available, minimum }: StockLevels, isInProduction: boolean): PlantStatus {
  if (isInProduction) return 'w-produkcji'
  if (available <= 0) return 'brak'
  return available < minimum ? 'niski-stan' : 'dostepna'
}

/** Nanosi rezerwacje: rozkłada je na lokalizacje i wylicza stan dostępny oraz status. */
export function finalizePlant(draft: PlantDraft, reserved: number): Plant {
  const { total, minimum, isInProduction, locations, ...details } = draft
  const stock: StockLevels = { total, reserved, available: total - reserved, minimum }

  let remaining = reserved
  const reservedLocations = locations.map((location) => {
    const reservedHere = Math.min(location.total, remaining)
    remaining -= reservedHere
    return { ...location, reserved: reservedHere }
  })
  if (sumBy(reservedLocations, (location) => location.reserved) !== reserved) {
    throw new Error(`Rezerwacje przekraczają stan rośliny ${draft.sku}`)
  }

  return { ...details, stock, locations: reservedLocations, status: getStatus(stock, isInProduction) }
}
