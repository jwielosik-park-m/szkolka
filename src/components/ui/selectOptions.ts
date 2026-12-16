import type { SelectOption } from './Select'

/** Zamienia listę wartości i słownik etykiet na opcje listy rozwijanej. */
export function toOptions<T extends string>(
  values: readonly T[],
  labels: Record<T, string>,
): Array<SelectOption<T>> {
  return values.map((value) => ({ value, label: labels[value] }))
}
