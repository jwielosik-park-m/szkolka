import { describe, expect, it } from 'vitest'
import { formatDate, formatMoney, formatNumber, formatPercent, formatWholeMoney } from './format'
import { grossFromNet, roundMoney } from './money'

/** Intl wstawia twarde spacje różnych rodzajów zależnie od wersji ICU. */
const withPlainSpaces = (text: string) => text.replace(/\s/g, ' ')

describe('formatMoney', () => {
  it.each([
    [0, '0,00 zł'],
    [4.9, '4,90 zł'],
    [999.999, '1 000,00 zł'],
    [1234.5, '1 234,50 zł'],
    [1234567.89, '1 234 567,89 zł'],
    [-15, '-15,00 zł'],
  ])('%d → %s', (value, expected) => {
    expect(withPlainSpaces(formatMoney(value))).toBe(expected)
  })
})

describe('pozostałe formaty', () => {
  it('kwota bez groszy', () => {
    expect(withPlainSpaces(formatWholeMoney(1234.5))).toBe('1 235 zł')
  })

  it('liczba z separatorem tysięcy', () => {
    expect(withPlainSpaces(formatNumber(1250))).toBe('1 250')
  })

  it('procent', () => {
    expect(withPlainSpaces(formatPercent(0.08))).toBe('8%')
  })

  it('data', () => {
    expect(formatDate('2026-03-05')).toBe('05.03.2026')
  })
})

describe('ceny', () => {
  it('zaokrągla do groszy mimo błędów zmiennoprzecinkowych', () => {
    expect(roundMoney(1.005)).toBe(1.01)
    expect(roundMoney(0.1 + 0.2)).toBe(0.3)
  })

  it.each([
    [10, 10.8],
    [14.9, 16.09],
    [4.9, 5.29],
  ])('netto %d z VAT 8% → brutto %d', (net, gross) => {
    expect(grossFromNet(net)).toBe(gross)
  })
})
