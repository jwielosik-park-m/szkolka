import { useMemo } from 'react'
import {
  parseOption,
  parsePage,
  parsePrice,
  parseSort,
  serializeSort,
} from '@/lib/urlParams'
import { PAGE_PARAM, useUrlParams } from '@/lib/useUrlParams'
import type { Sort } from '@/types/common'
import {
  CONTAINERS,
  PLANT_GROUPS,
  PLANT_SORT_FIELDS,
  PLANT_STATUSES,
  type PlantListParams,
  type PlantSortField,
} from '@/types/plant'

const PAGE_SIZE = 20

/** Nazwy parametrów w adresie. */
const PARAMS = {
  search: 'q',
  group: 'grupa',
  container: 'pojemnik',
  status: 'status',
  locationId: 'lokalizacja',
  priceFrom: 'cenaOd',
  priceTo: 'cenaDo',
  onlyAvailable: 'dostepne',
} as const

export type PlantFilterName = keyof typeof PARAMS

const FILTER_NAMES = Object.keys(PARAMS) as PlantFilterName[]

export function usePlantFilters() {
  const [searchParams, update] = useUrlParams()

  const params = useMemo<PlantListParams>(
    () => ({
      search: searchParams.get(PARAMS.search) ?? undefined,
      group: parseOption(searchParams.get(PARAMS.group), PLANT_GROUPS),
      container: parseOption(searchParams.get(PARAMS.container), CONTAINERS),
      status: parseOption(searchParams.get(PARAMS.status), PLANT_STATUSES),
      locationId: searchParams.get(PARAMS.locationId) ?? undefined,
      priceFrom: parsePrice(searchParams.get(PARAMS.priceFrom)),
      priceTo: parsePrice(searchParams.get(PARAMS.priceTo)),
      onlyAvailable: searchParams.get(PARAMS.onlyAvailable) === '1' || undefined,
      sort: parseSort(searchParams.get('sort'), PLANT_SORT_FIELDS),
      page: parsePage(searchParams.get(PAGE_PARAM)),
      pageSize: PAGE_SIZE,
    }),
    [searchParams],
  )

  return {
    params,
    /** Ceny dokładnie tak, jak je wpisano. Liczba zgubiłaby przecinek w trakcie pisania. */
    priceText: {
      from: searchParams.get(PARAMS.priceFrom) ?? '',
      to: searchParams.get(PARAMS.priceTo) ?? '',
    },
    activeCount: FILTER_NAMES.filter((name) => params[name] !== undefined).length,
    setFilter: (name: PlantFilterName, value: string | undefined) =>
      update({ [PARAMS[name]]: value }),
    setSort: (sort: Sort<PlantSortField> | undefined) => update({ sort: serializeSort(sort) }),
    setPage: (page: number) => update({ [PAGE_PARAM]: page > 1 ? String(page) : undefined }),
    clearFilters: () =>
      update(Object.fromEntries(FILTER_NAMES.map((name) => [PARAMS[name], undefined]))),
  }
}

export type PlantFiltersState = ReturnType<typeof usePlantFilters>
