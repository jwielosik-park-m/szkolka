import { EanBarcode } from '@/components/EanBarcode'
import { PlantGroupIcon } from '@/components/PlantGroupIcon'
import { LatinName } from '@/components/PlantName'
import { PlantStatusBadge } from '@/components/StatusBadge'
import { CONTAINER_LABELS, PLANT_GROUP_LABELS } from '@/lib/labels'
import type { Plant } from '@/types/plant'

/** Nagłówek strony rośliny w formie etykiety szkółkarskiej: nazwa, forma i kod do skanowania. */
export function PlantLabel({ plant }: { plant: Plant }) {
  return (
    <header className="clip-tag relative mb-5 flex flex-wrap items-center gap-x-6 gap-y-5 rounded-l-card bg-leaf-600 py-5 pl-5 pr-14 text-white sm:pl-6 sm:pr-16">
      <title>{`${plant.namePl} ${plant.cultivar ?? ''} | Park-M`}</title>
      <PlantGroupIcon group={plant.group} large />
      <div className="flex min-w-0 flex-1 basis-64 flex-col items-start gap-2">
        <div>
          <h1 className="text-2xl">{plant.namePl}</h1>
          <p className="text-lg">
            <LatinName nameLatin={plant.nameLatin} cultivar={plant.cultivar} />
          </p>
        </div>
        <p>
          {PLANT_GROUP_LABELS[plant.group]}, {CONTAINER_LABELS[plant.container]}, {plant.size}
        </p>
        <PlantStatusBadge status={plant.status} />
      </div>
      <EanBarcode ean={plant.ean} />
      <span
        aria-hidden
        className="absolute right-5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-canvas"
      />
    </header>
  )
}
