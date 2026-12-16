import { endOfMonth, formatISO, startOfMonth, subMonths } from 'date-fns'
import { sumBy } from '@/lib/money'
import { db } from '@/mocks/db'
import type { DashboardSummary, MonthlySalesComparison } from '@/types/report'
import { OPEN_RESERVATION_STATUSES } from '@/types/reservation'
import { delay } from './delay'
import { getLowStockPlants, getSalesByMonth, sumMoney } from './reportQuery'
import { sortReservations } from './reservationQuery'

const LIST_LENGTH = 6

/** Ostatnie 12 miesięcy zestawione z tymi samymi miesiącami rok wcześniej. */
function compareWithPreviousYear(): MonthlySalesComparison[] {
  const months = getSalesByMonth(db.sales, {
    from: formatISO(startOfMonth(subMonths(db.today, 23)), { representation: 'date' }),
    to: formatISO(endOfMonth(db.today), { representation: 'date' }),
  })
  const previousYear = months.slice(0, 12)
  return months.slice(12).map(({ month, value }, index) => ({
    month,
    value,
    previousYearValue: previousYear[index]?.value ?? 0,
  }))
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  await delay()
  const { plants, reservations } = db
  const openReservations = reservations.filter(({ status }) =>
    OPEN_RESERVATION_STATUSES.includes(status),
  )
  const lowStockPlants = getLowStockPlants(plants)

  return {
    plantCount: plants.length,
    stockQuantity: sumBy(plants, ({ stock }) => stock.total),
    stockValue: sumMoney(plants, ({ stock, priceNet }) => stock.total * priceNet),
    openReservationsCount: openReservations.length,
    openReservationsValue: sumMoney(openReservations, ({ value }) => value),
    lowStockCount: lowStockPlants.length,
    salesByMonth: compareWithPreviousYear(),
    upcomingPickups: sortReservations(openReservations, {
      field: 'pickupDate',
      direction: 'asc',
    }).slice(0, LIST_LENGTH),
    lowStockPlants: lowStockPlants.slice(0, LIST_LENGTH),
  }
}
