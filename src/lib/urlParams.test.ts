import { describe, expect, it } from 'vitest'
import { parseIsoDate, parseOption, parsePage, parsePrice, parseSort } from './urlParams'

describe('parametry z adresu', () => {
  it('przyjmuje tylko znane opcje', () => {
    expect(parseOption('b', ['a', 'b'])).toBe('b')
    expect(parseOption('x', ['a', 'b'])).toBeUndefined()
    expect(parseOption(null, ['a', 'b'])).toBeUndefined()
  })

  it.each([
    ['3', 3],
    ['0', 1],
    ['-2', 1],
    ['1.5', 1],
    ['abc', 1],
    [null, 1],
  ])('strona %s → %i', (value, expected) => {
    expect(parsePage(value)).toBe(expected)
  })

  it.each([
    ['12.5', 12.5],
    ['12,50', 12.5],
    ['0', 0],
    ['', undefined],
    ['-1', undefined],
    ['abc', undefined],
    [null, undefined],
  ])('cena %s → %s', (value, expected) => {
    expect(parsePrice(value)).toBe(expected)
  })

  it('odczytuje sortowanie', () => {
    expect(parseSort('price-desc', ['name', 'price'])).toEqual({
      field: 'price',
      direction: 'desc',
    })
    expect(parseSort('price', ['name', 'price'])).toBeUndefined()
    expect(parseSort('hack-asc', ['name', 'price'])).toBeUndefined()
  })

  it('odrzuca błędne daty', () => {
    expect(parseIsoDate('2026-03-05')).toBe('2026-03-05')
    expect(parseIsoDate('2026-13-45')).toBeUndefined()
    expect(parseIsoDate('05.03.2026')).toBeUndefined()
  })
})
