import { describe, expect, it } from 'vitest'
import { toCsv } from './csv'
import { formatCount } from './plural'

describe('toCsv', () => {
  const columns = [
    { header: 'Nazwa', value: (row: { name: string; price: number | null }) => row.name },
    { header: 'Cena', value: (row: { name: string; price: number | null }) => row.price },
  ]

  it('zapisuje liczby z przecinkiem, a brak wartości jako puste pole', () => {
    const rows = [
      { name: 'Głóg', price: 4.9 },
      { name: 'Buk', price: null },
    ]
    expect(toCsv(rows, columns)).toBe('Nazwa;Cena\r\nGłóg;4,9\r\nBuk;')
  })

  it('cytuje średniki i cudzysłowy, a formuły unieszkodliwia', () => {
    const rows = [
      { name: 'a;"b"', price: 1 },
      { name: '=1+1', price: -2 },
    ]
    expect(toCsv(rows, columns)).toBe('Nazwa;Cena\r\n"a;""b""";1\r\n\'=1+1;-2')
  })
})

describe('formatCount', () => {
  it.each([
    [1, '1 roślina'],
    [3, '3 rośliny'],
    [5, '5 roślin'],
    [12, '12 roślin'],
    [22, '22 rośliny'],
    [0, '0 roślin'],
  ])('%i → %s', (count, expected) => {
    expect(formatCount(count, ['roślina', 'rośliny', 'roślin'])).toBe(expected)
  })
})
