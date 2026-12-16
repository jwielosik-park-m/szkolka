import { StockBar } from '@/components/StockBar'
import { stockTextClass } from '@/components/stockStyles'
import { Card } from '@/components/ui/Card'
import { DescriptionList } from '@/components/ui/DescriptionList'
import { cn } from '@/lib/cn'
import { formatNumber } from '@/lib/format'
import { formatCount } from '@/lib/plural'
import type { Plant } from '@/types/plant'

function getStockMessage({ status, stock }: Plant): string | undefined {
  if (status === 'niski-stan') {
    const missing = stock.minimum - stock.available
    return `Do stanu minimalnego brakuje ${formatCount(missing, ['sztuki', 'sztuk', 'sztuk'])}.`
  }
  if (status === 'brak') return 'Wszystkie sztuki są sprzedane lub zarezerwowane.'
  if (status === 'w-produkcji') return 'Partia rośnie i nie jest jeszcze w sprzedaży.'
  return undefined
}

export function PlantStockCard({ plant }: { plant: Plant }) {
  const { status, stock } = plant
  const message = getStockMessage(plant)

  return (
    <Card title="Stan">
      <p className={cn('mb-3 flex items-baseline gap-2', stockTextClass(status))}>
        <span className="font-display text-3xl tabular-nums">{formatNumber(stock.available)}</span>
        <span>szt. dostępnych</span>
      </p>
      <StockBar available={stock.available} reserved={stock.reserved} />
      {message && <p className="mt-3 text-sm">{message}</p>}
      <div className="mt-3">
        <DescriptionList
          items={[
            { label: 'Zarezerwowane', value: formatNumber(stock.reserved) },
            { label: 'Stan łączny', value: formatNumber(stock.total) },
            { label: 'Stan minimalny', value: formatNumber(stock.minimum) },
          ]}
        />
      </div>
    </Card>
  )
}
