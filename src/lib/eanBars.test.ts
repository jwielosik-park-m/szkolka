import { describe, expect, it } from 'vitest'
import { encodeEan13 } from './eanBars'

describe('encodeEan13', () => {
  it('koduje cyfry zgodnie ze standardem', () => {
    // 5901234123457: pierwsza cyfra 5 daje układ LGGLLG dla cyfr 901234.
    const left = ['0001011', '0100111', '0110011', '0010011', '0111101', '0011101']
    const right = ['1100110', '1101100', '1000010', '1011100', '1001110', '1000100']
    expect(encodeEan13('5901234123457')).toBe(`101${left.join('')}01010${right.join('')}101`)
  })

  it('zawsze ma 95 modułów', () => {
    expect(encodeEan13('4006381333931')).toHaveLength(95)
  })

  it('dla błędnego kodu zwraca null', () => {
    expect(encodeEan13('5901234123458')).toBeNull()
  })
})
