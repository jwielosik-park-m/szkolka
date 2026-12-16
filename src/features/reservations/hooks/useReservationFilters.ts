import { useMemo } from 'react'
import {
  parseIsoDate,
  parseOption,
  parsePage,
  parseSort,
  serializeSort,
} from '@/lib/urlParams'
import { PAGE_PARAM, useUrlParams } from '@/lib/useUrlParams'
import type { Sort } from '@/types/common'
import {
  RESERVATION_SORT_FIELDS,
  RESERVATION_STATUSES,
  type ReservationListParams,
  type ReservationSortField,
} from '@/types/reservation'

const PAGE_SIZE = 15

const PARAMS = {
  status: 'status',
  customerId: 'klient',
  salespersonId: 'handlowiec',
  pickupFrom: 'od',
  pickupTo: 'do',
} as const

export type ReservationFilterName = keyof typeof PARAMS

const FILTER_NAMES = Object.keys(PARAMS) as ReservationFilterName[]

export function useReservationFilters() {
  const [searchParams, update] = useUrlParams()

  const params = useMemo<ReservationListParams>(
    () => ({
      status: parseOption(searchParams.get(PARAMS.status), RESERVATION_STATUSES),
      customerId: searchParams.get(PARAMS.customerId) ?? undefined,
      salespersonId: searchParams.get(PARAMS.salespersonId) ?? undefined,
      pickupFrom: parseIsoDate(searchParams.get(PARAMS.pickupFrom)),
      pickupTo: parseIsoDate(searchParams.get(PARAMS.pickupTo)),
      // Bez wybranego sortowania najnowsze rezerwacje są na górze.
      sort: parseSort(searchParams.get('sort'), RESERVATION_SORT_FIELDS) ?? {
        field: 'createdAt',
        direction: 'desc',
      },
      page: parsePage(searchParams.get(PAGE_PARAM)),
      pageSize: PAGE_SIZE,
    }),
    [searchParams],
  )

  return {
    params,
    activeCount: FILTER_NAMES.filter((name) => params[name] !== undefined).length,
    setFilter: (name: ReservationFilterName, value: string | undefined) =>
      update({ [PARAMS[name]]: value }),
    setSort: (sort: Sort<ReservationSortField> | undefined) =>
      update({ sort: serializeSort(sort) }),
    setPage: (page: number) => update({ [PAGE_PARAM]: page > 1 ? String(page) : undefined }),
    clearFilters: () =>
      update(Object.fromEntries(FILTER_NAMES.map((name) => [PARAMS[name], undefined]))),
  }
}

export type ReservationFiltersState = ReturnType<typeof useReservationFilters>
