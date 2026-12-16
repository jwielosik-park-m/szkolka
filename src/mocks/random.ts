export interface Random {
  /** Liczba z przedziału [0, 1). */
  next: () => number
  /** Liczba całkowita, obie granice włącznie. */
  int: (min: number, max: number) => number
  chance: (probability: number) => boolean
  pick: <T>(items: readonly T[]) => T
  /** Różne elementy w losowej kolejności. */
  sample: <T>(items: readonly T[], count: number) => T[]
}

/** Generator mulberry32: ten sam seed zawsze daje ten sam ciąg. */
export function createRandom(seed: number): Random {
  let state = seed

  const next = () => {
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), 1 | state)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 2 ** 32
  }

  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1))

  const pick = <T>(items: readonly T[]): T => {
    if (items.length === 0) throw new Error('Nie można losować z pustej listy')
    return items[int(0, items.length - 1)] as T
  }

  const sample = <T>(items: readonly T[], count: number): T[] => {
    const pool = [...items]
    const result: T[] = []
    while (result.length < count && pool.length > 0) {
      result.push(...pool.splice(int(0, pool.length - 1), 1))
    }
    return result
  }

  return { next, int, chance: (probability) => next() < probability, pick, sample }
}
