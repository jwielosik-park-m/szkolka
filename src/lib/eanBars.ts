import { isValidEan13 } from './ean'

/** Kody L cyfr 0–9. Kody R to ich negacja, a kody G to odwrócone kody R. */
const L_CODES = [
  '0001101',
  '0011001',
  '0010011',
  '0111101',
  '0100011',
  '0110001',
  '0101111',
  '0111011',
  '0110111',
  '0001011',
]

/** Pierwszej cyfry nie rysuje się wprost: wynika z układu kodów L i G w lewej połowie. */
const LEFT_PATTERNS = [
  'LLLLLL',
  'LLGLGG',
  'LLGGLG',
  'LLGGGL',
  'LGLLGG',
  'LGGLLG',
  'LGGGLL',
  'LGLGLG',
  'LGLGGL',
  'LGGLGL',
]

const invert = (code: string) => Array.from(code, (bit) => (bit === '1' ? '0' : '1')).join('')
const reverse = (code: string) => Array.from(code).reverse().join('')

function encodeDigit(digit: string, set: string): string {
  const leftCode = L_CODES[Number(digit)] ?? ''
  if (set === 'L') return leftCode
  return set === 'R' ? invert(leftCode) : reverse(invert(leftCode))
}

/** 95 modułów kodu EAN-13, gdzie „1” to czarny pasek. null dla błędnego kodu. */
export function encodeEan13(ean: string): string | null {
  if (!isValidEan13(ean)) return null
  const pattern = LEFT_PATTERNS[Number(ean[0])] ?? ''
  const left = Array.from(ean.slice(1, 7), (digit, i) => encodeDigit(digit, pattern[i] ?? 'L'))
  const right = Array.from(ean.slice(7), (digit) => encodeDigit(digit, 'R'))
  return `101${left.join('')}01010${right.join('')}101`
}
