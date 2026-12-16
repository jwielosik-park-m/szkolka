export const PLANT_VAT_RATE = 0.08

/** Zaokrągla do groszy. Poprawka chroni przed błędami typu 1.005 → 1.00. */
export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function grossFromNet(net: number, vatRate: number = PLANT_VAT_RATE): number {
  return roundMoney(net * (1 + vatRate))
}

export function sumBy<T>(items: readonly T[], getValue: (item: T) => number): number {
  return items.reduce((sum, item) => sum + getValue(item), 0)
}
