import {
  Flower2,
  Grape,
  Shrub,
  TreeDeciduous,
  TreePine,
  Wheat,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import type { PlantGroup } from '@/types/plant'

const ICONS: Record<PlantGroup, LucideIcon> = {
  'drzewa-lisciaste': TreeDeciduous,
  iglaste: TreePine,
  'krzewy-lisciaste': Shrub,
  byliny: Flower2,
  pnacza: Grape,
  trawy: Wheat,
}

interface PlantGroupIconProps {
  group: PlantGroup
  large?: boolean
}

/** Zastępuje zdjęcie rośliny. Nazwa grupy jest zawsze obok w tekście, więc ikona jest ozdobna. */
export function PlantGroupIcon({ group, large = false }: PlantGroupIconProps) {
  const Icon = ICONS[group]
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-control bg-leaf-100 text-leaf-700',
        large ? 'size-20' : 'size-9',
      )}
    >
      <Icon className={large ? 'size-11' : 'size-5'} strokeWidth={large ? 1.25 : 1.75} />
    </span>
  )
}
