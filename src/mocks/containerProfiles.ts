import type { Container, PlantGroup } from '@/types/plant'
import type { LocationType } from '@/types/stock'

interface ContainerProfile {
  /** Typowy zakres stanu jednej pozycji. */
  stock: readonly [min: number, max: number]
  /** Typowa wielkość pozycji w rezerwacji i krok zaokrąglenia. */
  order: readonly [min: number, max: number]
  orderStep: number
  sites: readonly LocationType[]
}

/** Małych doniczek są tysiące w tunelach, dużych drzew kilkanaście na kwaterach. */
export const CONTAINER_PROFILES: Record<Container, ContainerProfile> = {
  P9: { stock: [200, 2400], order: [40, 300], orderStep: 10, sites: ['tunel'] },
  C2: { stock: [80, 900], order: [20, 120], orderStep: 5, sites: ['tunel', 'kwatera'] },
  C3: { stock: [60, 500], order: [10, 80], orderStep: 5, sites: ['tunel', 'kwatera'] },
  C5: { stock: [30, 220], order: [5, 40], orderStep: 1, sites: ['kwatera'] },
  C10: { stock: [10, 70], order: [2, 12], orderStep: 1, sites: ['kwatera'] },
  C25: { stock: [8, 35], order: [1, 6], orderStep: 1, sites: ['kwatera'] },
  balot: { stock: [10, 60], order: [1, 12], orderStep: 1, sites: ['pole'] },
  'goly-korzen': { stock: [200, 3000], order: [100, 600], orderStep: 25, sites: ['pole'] },
}

export function getSeason(container: Container, group: PlantGroup): string {
  if (container === 'goly-korzen') return 'październik–kwiecień'
  if (container === 'balot') return 'wrzesień–maj'
  if (group === 'byliny' || group === 'trawy') return 'kwiecień–październik'
  return 'marzec–listopad'
}

/** Udział miesięcy (styczeń–grudzień) w rocznej sprzedaży. Każdy wiersz sumuje się do 1. */
const POT_SEASONALITY = [0.01, 0.02, 0.12, 0.2, 0.18, 0.09, 0.05, 0.06, 0.1, 0.1, 0.05, 0.02]
const BARE_ROOT_SEASONALITY = [0.02, 0.05, 0.25, 0.2, 0, 0, 0, 0, 0, 0.2, 0.22, 0.06]

export function getSeasonality(container: Container, monthIndex: number): number {
  const weights = container === 'goly-korzen' ? BARE_ROOT_SEASONALITY : POT_SEASONALITY
  return weights[monthIndex] ?? 0
}
