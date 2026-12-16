import type { PlantStatus } from '@/types/plant'

/** Tło wiersza lub karty, dzięki któremu niski stan widać od razu na całej liście. */
export function stockRowClass(status: PlantStatus): string | undefined {
  if (status === 'niski-stan') return 'bg-low-soft/40'
  if (status === 'brak') return 'bg-out-soft/40'
  return undefined
}

export function stockTextClass(status: PlantStatus): string {
  if (status === 'niski-stan') return 'font-semibold text-low-ink'
  if (status === 'brak') return 'font-semibold text-out-ink'
  return 'font-semibold'
}
