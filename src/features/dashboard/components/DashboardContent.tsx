import { Link } from 'react-router'
import { ChartData } from '@/components/charts/ChartData'
import { SalesComparisonChart } from '@/components/charts/SalesComparisonChart'
import { LowStockList } from '@/components/LowStockList'
import { Card } from '@/components/ui/Card'
import { StatStrip } from '@/components/ui/StatStrip'
import { formatMoney, formatMonth, formatNumber, formatWholeMoney } from '@/lib/format'
import type { DashboardSummary } from '@/types/report'
import { UpcomingPickups } from './UpcomingPickups'

export function DashboardContent({ summary }: { summary: DashboardSummary }) {
  return (
    <div className="flex flex-col gap-5">
      <DashboardStats summary={summary} />
      <div className="grid items-start gap-5 xl:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-5 xl:col-span-2">
          <Card title="Sprzedaż netto rok do roku" action={<CardLink to="/raporty">Raporty</CardLink>}>
            <SalesComparisonChart data={summary.salesByMonth} />
            <p className="mt-3 text-sm text-ink-muted">
              Ostatni miesiąc na wykresie jeszcze trwa, więc jego wynik urośnie.
            </p>
            <ChartData
              caption="Sprzedaż netto rok do roku"
              columns={['Miesiąc', 'Sprzedaż', 'Rok wcześniej']}
              rows={summary.salesByMonth.map(({ month, value, previousYearValue }) => [
                formatMonth(month),
                formatMoney(value),
                formatMoney(previousYearValue),
              ])}
            />
          </Card>
          <Card
            title="Najpilniejsze niskie stany"
            action={<CardLink to="/magazyn?niskie=1">Wszystkie niskie stany</CardLink>}
          >
            <LowStockList plants={summary.lowStockPlants} />
          </Card>
        </div>
        <Card
          title="Najbliższe odbiory"
          action={<CardLink to="/rezerwacje?sort=pickupDate-asc">Rezerwacje</CardLink>}
        >
          <UpcomingPickups reservations={summary.upcomingPickups} />
        </Card>
      </div>
    </div>
  )
}

function DashboardStats({ summary }: { summary: DashboardSummary }) {
  return (
    <StatStrip
      stats={[
        { label: 'Pozycje w katalogu', value: formatNumber(summary.plantCount), to: '/rosliny' },
        { label: 'Sztuki na stanie', value: formatNumber(summary.stockQuantity), to: '/magazyn' },
        { label: 'Wartość magazynu netto', value: formatWholeMoney(summary.stockValue) },
        {
          label: 'Otwarte rezerwacje',
          value: formatNumber(summary.openReservationsCount),
          detail: `${formatWholeMoney(summary.openReservationsValue)} netto`,
          to: '/rezerwacje',
        },
        {
          label: 'Niski stan lub brak',
          value: formatNumber(summary.lowStockCount),
          to: '/magazyn?niskie=1',
          isWarning: summary.lowStockCount > 0,
        },
      ]}
    />
  )
}

function CardLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="rounded-sm text-sm font-semibold text-leaf-700 hover:underline">
      {children}
    </Link>
  )
}
