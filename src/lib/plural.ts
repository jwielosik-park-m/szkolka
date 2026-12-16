import { formatNumber } from './format'

const pluralRules = new Intl.PluralRules('pl-PL')

/** [1 roślina, 2 rośliny, 5 roślin] */
export type PluralForms = readonly [one: string, few: string, many: string]

/** formatCount(22, ['roślina', 'rośliny', 'roślin']) → „22 rośliny” */
export function formatCount(count: number, [one, few, many]: PluralForms): string {
  const rule = pluralRules.select(count)
  const form = rule === 'one' ? one : rule === 'few' ? few : many
  return `${formatNumber(count)} ${form}`
}
