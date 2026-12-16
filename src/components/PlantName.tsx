import { Link } from 'react-router'
import type { PlantSummary } from '@/types/plant'
import { PlantGroupIcon } from './PlantGroupIcon'

type NamedPlant = Pick<PlantSummary, 'nameLatin' | 'cultivar'>

/** Konwencja botaniczna: rodzaj i gatunek kursywą, odmiana prosto w apostrofach. */
export function LatinName({ nameLatin, cultivar }: NamedPlant) {
  return (
    <span>
      <i lang="la">{nameLatin}</i>
      {cultivar && ` '${cultivar}'`}
    </span>
  )
}

interface PlantNameProps {
  plant: PlantSummary
  withIcon?: boolean
}

/** Nazwa rośliny z linkiem do jej strony. */
export function PlantName({ plant, withIcon = false }: PlantNameProps) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      {withIcon && <PlantGroupIcon group={plant.group} />}
      <span className="flex min-w-0 flex-col">
        <Link
          to={`/rosliny/${plant.id}`}
          className="rounded-sm font-semibold text-ink hover:text-leaf-700 hover:underline"
        >
          {plant.namePl}
        </Link>
        <span className="text-xs text-ink-muted">
          <LatinName nameLatin={plant.nameLatin} cultivar={plant.cultivar} />
        </span>
      </span>
    </span>
  )
}
