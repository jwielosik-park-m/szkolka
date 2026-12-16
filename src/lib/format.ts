import { format, parseISO } from 'date-fns'
import { pl } from 'date-fns/locale'
import type { IsoDate, IsoDateTime } from '@/types/common'

// „always”, bo pl-PL domyślnie nie rozdziela tysięcy w liczbach czterocyfrowych.
const moneyFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  useGrouping: 'always',
})
const wholeMoneyFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  maximumFractionDigits: 0,
  useGrouping: 'always',
})
const compactMoneyFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  notation: 'compact',
  maximumFractionDigits: 1,
})
const numberFormat = new Intl.NumberFormat('pl-PL', {
  maximumFractionDigits: 2,
  useGrouping: 'always',
})
const percentFormat = new Intl.NumberFormat('pl-PL', {
  style: 'percent',
  maximumFractionDigits: 1,
})

/** 1234.5 → „1 234,50 zł” */
export function formatMoney(value: number): string {
  return moneyFormat.format(value)
}

/** 1234.5 → „1 235 zł”. Do podsumowań i etykiet na wykresach. */
export function formatWholeMoney(value: number): string {
  return wholeMoneyFormat.format(value)
}

/** 120000 → „120 tys. zł”. Do osi wykresów. */
export function formatCompactMoney(value: number): string {
  return compactMoneyFormat.format(value)
}

export function formatNumber(value: number): string {
  return numberFormat.format(value)
}

/** 0.08 → „8%” */
export function formatPercent(value: number): string {
  return percentFormat.format(value)
}

/** „2026-03-05” → „05.03.2026” */
export function formatDate(value: IsoDate | IsoDateTime): string {
  return format(parseISO(value), 'dd.MM.yyyy', { locale: pl })
}

export function formatDateTime(value: IsoDateTime): string {
  return format(parseISO(value), 'dd.MM.yyyy, HH:mm', { locale: pl })
}

/** „2026-03” → „mar 2026” */
export function formatMonth(value: string): string {
  return format(parseISO(`${value}-01`), 'LLL yyyy', { locale: pl })
}
