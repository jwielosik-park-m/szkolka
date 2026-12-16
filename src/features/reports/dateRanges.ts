import { formatISO, startOfMonth, startOfYear, subMonths, subYears } from 'date-fns'
import type { DateRange } from '@/types/common'

export const RANGE_PRESETS = [
  'ten-miesiac',
  'ostatnie-3-miesiace',
  'ostatnie-12-miesiecy',
  'ten-rok',
  'poprzedni-rok',
] as const
export type RangePreset = (typeof RANGE_PRESETS)[number]

export const RANGE_PRESET_LABELS: Record<RangePreset, string> = {
  'ten-miesiac': 'Ten miesiąc',
  'ostatnie-3-miesiace': 'Ostatnie 3 miesiące',
  'ostatnie-12-miesiecy': 'Ostatnie 12 miesięcy',
  'ten-rok': 'Ten rok',
  'poprzedni-rok': 'Poprzedni rok',
}

export const DEFAULT_PRESET: RangePreset = 'ostatnie-12-miesiecy'

const toIsoDate = (date: Date) => formatISO(date, { representation: 'date' })

/** Zakresy zaczynają się z początkiem miesiąca, więc na wykresie pierwszy miesiąc jest pełny. */
export function getPresetRange(preset: RangePreset, today: Date): DateRange {
  const to = toIsoDate(today)
  switch (preset) {
    case 'ten-miesiac':
      return { from: toIsoDate(startOfMonth(today)), to }
    case 'ostatnie-3-miesiace':
      return { from: toIsoDate(startOfMonth(subMonths(today, 2))), to }
    case 'ostatnie-12-miesiecy':
      return { from: toIsoDate(startOfMonth(subMonths(today, 11))), to }
    case 'ten-rok':
      return { from: toIsoDate(startOfYear(today)), to }
    case 'poprzedni-rok': {
      const year = subYears(today, 1).getFullYear()
      return { from: `${year}-01-01`, to: `${year}-12-31` }
    }
  }
}

/** Nazwa gotowego zakresu albo undefined, gdy daty wybrano ręcznie. */
export function findPreset({ from, to }: DateRange, today: Date): RangePreset | undefined {
  return RANGE_PRESETS.find((preset) => {
    const range = getPresetRange(preset, today)
    return range.from === from && range.to === to
  })
}

/** Zamienione daty układa po kolei, zamiast pokazywać pusty raport. */
export function orderRange({ from, to }: DateRange): DateRange {
  return from <= to ? { from, to } : { from: to, to: from }
}
