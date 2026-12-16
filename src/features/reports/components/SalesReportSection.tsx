import { ChartData } from '@/components/charts/ChartData'
import { GroupBarChart } from '@/components/charts/GroupBarChart'
import { MonthlySalesChart } from '@/components/charts/MonthlySalesChart'
import { Card } from '@/components/ui/Card'
import { StatStrip } from '@/components/ui/StatStrip'
import { formatMoney, formatMonth, formatNumber, formatWholeMoney } from '@/lib/format'
import { PLANT_GROUP_LABELS } from '@/lib/labels'
import { formatCount } from '@/lib/plural'
import type { SalesReport } from '@/types/report'
import { TopPlantsTable } from './TopPlantsTable'

export function SalesReportSection({ report }: { report: SalesReport }) {
  const { salesValue, soldQuantity, reservationsValue, reservationsCount } = report

  return (
    <div className="flex flex-col gap-5">
      <StatStrip
        stats={[
          { label: 'Sprzedaż netto', value: formatWholeMoney(salesValue) },
          { label: 'Sprzedane sztuki', value: formatNumber(soldQuantity) },
          {
            label: 'Nowe rezerwacje netto',
            value: formatWholeMoney(reservationsValue),
            detail: formatCount(reservationsCount, ['rezerwacja', 'rezerwacje', 'rezerwacji']),
          },
        ]}
      />
      {soldQuantity === 0 ? (
        <Card title="Sprzedaż">
          <p className="text-ink-muted">
            W tym okresie nic nie sprzedano. Wybierz dłuższy zakres dat.
          </p>
        </Card>
      ) : (
        <SalesCharts report={report} />
      )}
    </div>
  )
}

function SalesCharts({ report: { byMonth, byGroup, topPlants } }: { report: SalesReport }) {
  return (
    <>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card title="Sprzedaż w miesiącach">
          <MonthlySalesChart data={byMonth} />
          <ChartData
            caption="Sprzedaż w miesiącach"
            columns={['Miesiąc', 'Sprzedaż netto']}
            rows={byMonth.map(({ month, value }) => [formatMonth(month), formatMoney(value)])}
          />
        </Card>
        <Card title="Sprzedaż i rezerwacje według grup">
          <GroupBarChart
            name="Sprzedaż netto"
            data={byGroup.map(({ group, salesValue }) => ({ group, value: salesValue }))}
          />
          <ChartData
            caption="Sprzedaż i rezerwacje według grup"
            columns={['Grupa', 'Sztuki', 'Sprzedaż netto', 'Rezerwacje netto']}
            rows={byGroup.map(({ group, soldQuantity, salesValue, reservationsValue }) => [
              PLANT_GROUP_LABELS[group],
              formatNumber(soldQuantity),
              formatMoney(salesValue),
              formatMoney(reservationsValue),
            ])}
          />
        </Card>
      </div>
      <Card title="10 roślin o najwyższej sprzedaży">
        <TopPlantsTable plants={topPlants} />
      </Card>
    </>
  )
}
