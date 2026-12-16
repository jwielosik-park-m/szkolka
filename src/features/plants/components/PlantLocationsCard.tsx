import { StockBar } from '@/components/StockBar'
import { Card } from '@/components/ui/Card'
import { formatNumber } from '@/lib/format'
import type { PlantLocationStock } from '@/types/plant'

export function PlantLocationsCard({ locations }: { locations: PlantLocationStock[] }) {
  return (
    <Card title="Gdzie stoi">
      <ul className="flex flex-col gap-4">
        {locations.map(({ locationId, locationName, total, reserved }) => (
          <li key={locationId} className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-semibold">{locationName}</span>
              <span className="text-sm tabular-nums text-ink-muted">
                {formatNumber(total - reserved)} dostępnych, {formatNumber(reserved)}{' '}
                zarezerwowanych
              </span>
            </div>
            <StockBar available={total - reserved} reserved={reserved} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
