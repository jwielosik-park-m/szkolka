/** Dzień bez godziny w formacie `yyyy-MM-dd`. */
export type IsoDate = string

/** Moment w czasie w formacie ISO 8601. */
export type IsoDateTime = string

export type SortDirection = 'asc' | 'desc'

export interface Sort<Field extends string> {
  field: Field
  direction: SortDirection
}

export interface ListParams<Field extends string> {
  /** Numer strony liczony od 1. */
  page: number
  pageSize: number
  sort?: Sort<Field>
}

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export interface DateRange {
  from: IsoDate
  to: IsoDate
}
