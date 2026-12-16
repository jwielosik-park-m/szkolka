import { startOfToday } from 'date-fns'
import { useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { QueryContent } from '@/components/ui/QueryContent'
import { DetailsSkeleton } from '@/components/ui/Skeleton'
import { cn } from '@/lib/cn'
import { DateRangeFilter } from './components/DateRangeFilter'
import { SalesReportSection } from './components/SalesReportSection'
import { StockReportSection } from './components/StockReportSection'
import { useSalesReport, useStockReport } from './useReportQueries'
import { useReportRange } from './useReportRange'

const staleClass = (isStale: boolean) => cn('transition-opacity', isStale && 'opacity-60')

export function ReportsPage() {
  const [today] = useState(startOfToday)
  const [range, setRange] = useReportRange(today)
  const sales = useSalesReport(range)
  const stock = useStockReport(range)

  return (
    <>
      <PageHeader
        title="Raporty"
        description="Okres dotyczy sprzedaży, rezerwacji i rotacji. Wartość magazynu i niskie stany są zawsze na dziś."
      />
      <DateRangeFilter range={range} today={today} onChange={setRange} />

      <div className="flex flex-col gap-5">
        <QueryContent query={sales} loading={<DetailsSkeleton />}>
          {(report) => (
            <div className={staleClass(sales.isPlaceholderData)}>
              <SalesReportSection report={report} />
            </div>
          )}
        </QueryContent>
        <QueryContent query={stock} loading={<DetailsSkeleton />}>
          {(report) => (
            <div className={staleClass(stock.isPlaceholderData)}>
              <StockReportSection report={report} />
            </div>
          )}
        </QueryContent>
      </div>
    </>
  )
}
