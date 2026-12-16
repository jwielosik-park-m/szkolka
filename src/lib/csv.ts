export interface CsvColumn<T> {
  header: string
  value: (row: T) => string | number | null
}

const SEPARATOR = ';'
const BYTE_ORDER_MARK = '﻿'

function toCell(value: string | number | null): string {
  if (value === null) return ''
  if (typeof value === 'number') return String(value).replace('.', ',')
  // Apostrof wyłącza formuły, które Excel uruchomiłby z tekstu zaczynającego się od tych znaków.
  const text = /^[=+\-@]/.test(value) ? `'${value}` : value
  return /[;"\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
}

/** CSV dla polskiego Excela: średnik między kolumnami i przecinek dziesiętny. */
export function toCsv<T>(rows: readonly T[], columns: ReadonlyArray<CsvColumn<T>>): string {
  const header = columns.map((column) => toCell(column.header))
  const lines = rows.map((row) => columns.map((column) => toCell(column.value(row))))
  return [header, ...lines].map((cells) => cells.join(SEPARATOR)).join('\r\n')
}

export function downloadCsv(fileName: string, content: string): void {
  const blob = new Blob([BYTE_ORDER_MARK, content], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}
