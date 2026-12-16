import type { ListParams, Paginated, Sort } from '@/types/common'

const collator = new Intl.Collator('pl', { numeric: true, sensitivity: 'base' })

export type SortSelectors<T, Field extends string> = Record<Field, (item: T) => string | number>

function compareValues(a: string | number, b: string | number): number {
  return typeof a === 'number' && typeof b === 'number'
    ? a - b
    : collator.compare(String(a), String(b))
}

/** Zwraca nową tablicę. Równe elementy zachowują dotychczasową kolejność. */
export function sortItems<T, Field extends string>(
  items: readonly T[],
  sort: Sort<Field> | undefined,
  selectors: SortSelectors<T, Field>,
): T[] {
  if (!sort) return [...items]
  const getValue = selectors[sort.field]
  const sign = sort.direction === 'asc' ? 1 : -1
  return items.toSorted((a, b) => sign * compareValues(getValue(a), getValue(b)))
}

/** Numer strony spoza zakresu zamienia na najbliższą istniejącą stronę. */
export function paginate<T>(
  items: readonly T[],
  { page, pageSize }: Pick<ListParams<string>, 'page' | 'pageSize'>,
): Paginated<T> {
  const lastPage = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = Math.min(Math.max(1, page), lastPage)
  const start = (currentPage - 1) * pageSize
  return {
    items: items.slice(start, start + pageSize),
    total: items.length,
    page: currentPage,
    pageSize,
  }
}
