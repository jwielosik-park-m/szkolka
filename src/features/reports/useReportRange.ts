import { useMemo } from 'react'
import { parseIsoDate } from '@/lib/urlParams'
import { useUrlParams } from '@/lib/useUrlParams'
import type { DateRange } from '@/types/common'
import { DEFAULT_PRESET, getPresetRange, orderRange } from './dateRanges'

// Rok z adresu ogranicza liczbę miesięcy na wykresie.
const EARLIEST_DATE = '2000-01-01'
const LATEST_DATE = '2099-12-31'

function parseRangeDate(value: string | null): string | undefined {
  const date = parseIsoDate(value)
  return date && date >= EARLIEST_DATE && date <= LATEST_DATE ? date : undefined
}

/** Zakres dat raportów w adresie strony. Domyślnie ostatnie 12 miesięcy. */
export function useReportRange(today: Date): [DateRange, (range: DateRange) => void] {
  const [searchParams, update] = useUrlParams()
  const from = parseRangeDate(searchParams.get('od'))
  const to = parseRangeDate(searchParams.get('do'))

  const range = useMemo(() => {
    const defaults = getPresetRange(DEFAULT_PRESET, today)
    return orderRange({ from: from ?? defaults.from, to: to ?? defaults.to })
  }, [from, to, today])

  return [range, (next) => update({ od: next.from, do: next.to })]
}
