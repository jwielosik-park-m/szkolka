import { describe, expect, it } from 'vitest'
import { eanCheckDigit, isValidEan13 } from './ean'

describe('eanCheckDigit', () => {
  it.each([
    ['400638133393', 1],
    ['590123412345', 7],
    ['000000000000', 0],
  ])('dla %s zwraca %i', (digits, expected) => {
    expect(eanCheckDigit(digits)).toBe(expected)
  })

  it.each(['', '123', '59012341234X', '5901234123457'])('odrzuca „%s”', (digits) => {
    expect(() => eanCheckDigit(digits)).toThrow()
  })
})

describe('isValidEan13', () => {
  it('przyjmuje kod z poprawną cyfrą kontrolną', () => {
    expect(isValidEan13('5901234123457')).toBe(true)
  })

  it.each([
    ['zła cyfra kontrolna', '5901234123458'],
    ['zamienione sąsiednie cyfry', '5901234132457'],
    ['za krótki', '590123412345'],
    ['za długi', '59012341234570'],
    ['litery', '59012341234AB'],
    ['spacje', '590 1234 1234 57'],
    ['pusty', ''],
  ])('odrzuca kod: %s', (_reason, code) => {
    expect(isValidEan13(code)).toBe(false)
  })
})
