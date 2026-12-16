import { ChartData } from '@/components/charts/ChartData'
import { GroupBarChart } from '@/components/charts/GroupBarChart'
import { LowStockList } from '@/components/LowStockList'
import { Card } from '@/components/ui/Card'
import { formatMoney, formatNumber } from '@/lib/format'
import { PLANT_GROUP_LABELS } from '@/lib/labels'
import type { StockReport } from '@/types/report'
import { RotationCard } from './RotationCard'

export function StockReportSection({ report }: { report: StockReport }) {
  const { valueByGroup, rotation, lowStock } = report

  return (
    <div className="grid items-start gap-5 xl:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-5">
        <Card title="Wartość magazynu według grup, stan na dziś">
          <GroupBarChart name="Wartość netto" data={valueByGroup} />
          <ChartData
            caption="Wartość magazynu według grup"
            columns={['Grupa', 'Sztuki', 'Wartość netto']}
            rows={valueByGroup.map(({ group, quantity, value }) => [
              PLANT_GROUP_LABELS[group],
              formatNumber(quantity),
              formatMoney(value),
            ])}
          />
        </Card>
        <RotationCard rotation={rotation} />
      </div>
      <Card title="Niskie stany na dziś">
        <LowStockList plants={lowStock} />
      </Card>
    </div>
  )
}
