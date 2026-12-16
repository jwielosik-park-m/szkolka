import type { Sort } from '@/types/common'

// Adres może wpisać każdy, więc nieznane wartości są pomijane zamiast psuć widok.

export function parseOption<T extends string>(
  value: string | null,
  allowed: readonly T[],
): T | undefined {
  return allowed.find((option) => option === value)
}

export function parsePage(value: string | null): number {
  const page = Number(value)
  return Number.isInteger(page) && page > 0 ? page : 1
}

/** Przyjmuje też przecinek dziesiętny: „12,50” → 12.5 */
export function parsePrice(value: string | null): number | undefined {
  if (!value?.trim()) return undefined
  const price = Number(value.replace(',', '.'))
  return Number.isFinite(price) && price >= 0 ? price : undefined
}

export function parseIsoDate(value: string | null): string | undefined {
  return value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))
    ? value
    : undefined
}

/** „priceNet-desc” → { field: 'priceNet', direction: 'desc' } */
export function parseSort<Field extends string>(
  value: string | null,
  fields: readonly Field[],
): Sort<Field> | undefined {
  const [rawField = '', direction] = value?.split('-') ?? []
  const field = parseOption(rawField, fields)
  if (!field || (direction !== 'asc' && direction !== 'desc')) return undefined
  return { field, direction }
}

export function serializeSort<Field extends string>(
  sort: Sort<Field> | undefined,
): string | undefined {
  return sort && `${sort.field}-${sort.direction}`
}
