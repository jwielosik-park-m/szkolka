/** Cyfra kontrolna EAN-13 dla pierwszych 12 cyfr kodu. */
export function eanCheckDigit(first12Digits: string): number {
  if (!/^\d{12}$/.test(first12Digits)) {
    throw new Error(`Oczekiwano 12 cyfr, jest: „${first12Digits}”`)
  }
  const sum = Array.from(first12Digits, Number).reduce(
    (total, digit, index) => total + digit * (index % 2 === 0 ? 1 : 3),
    0,
  )
  return (10 - (sum % 10)) % 10
}

export function isValidEan13(code: string): boolean {
  return /^\d{13}$/.test(code) && eanCheckDigit(code.slice(0, 12)) === Number(code[12])
}
