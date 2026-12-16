import { useMemo } from 'react'
import { parseOption } from '@/lib/urlParams'
import { useUrlParams } from '@/lib/useUrlParams'
import { LOCATION_TYPES, type LocationType, type StockFilters } from '@/types/stock'

export function useStockFilters() {
  const [searchParams, update] = useUrlParams()

  const filters = useMemo<StockFilters>(
    () => ({
      search: searchParams.get('q') ?? undefined,
      type: parseOption(searchParams.get('typ'), LOCATION_TYPES),
      onlyLow: searchParams.get('niskie') === '1' || undefined,
    }),
    [searchParams],
  )

  return {
    filters,
    activeCount: Object.values(filters).filter((value) => value !== undefined).length,
    setSearch: (value: string) => update({ q: value }),
    setType: (value: LocationType | undefined) => update({ typ: value }),
    setOnlyLow: (value: boolean) => update({ niskie: value ? '1' : undefined }),
    clearFilters: () => update({ q: undefined, typ: undefined, niskie: undefined }),
  }
}
