import { sumBy } from '@/lib/money'
import { db } from '@/mocks/db'
import type { DateRange } from '@/types/common'
import type { SalesReport, StockReport } from '@/types/report'
import { delay } from './delay'
import {
  getLowStockPlants,
  getPlantRotation,
  getSalesByGroup,
  getSalesByMonth,
  getStockValueByGroup,
  getTopPlants,
  reservationsInRange,
  salesInRange,
  sumMoney,
} from './reportQuery'

export async function getSalesReport(range: DateRange): Promise<SalesReport> {
  await delay()
  const sales = salesInRange(db.sales, range)
  const reservations = reservationsInRange(db.reservations, range)

  return {
    salesValue: sumMoney(sales, ({ value }) => value),
    soldQuantity: sumBy(sales, ({ quantity }) => quantity),
    reservationsValue: sumMoney(reservations, ({ value }) => value),
    reservationsCount: reservations.length,
    byGroup: getSalesByGroup(db.plants, sales, reservations),
    byMonth: getSalesByMonth(sales, range),
    topPlants: getTopPlants(db.plants, sales),
  }
}

/** Wartość i niskie stany są na dziś, rotacja dotyczy wybranego okresu. */
export async function getStockReport(range: DateRange): Promise<StockReport> {
  await delay()
  return {
    valueByGroup: getStockValueByGroup(db.plants),
    rotation: getPlantRotation(db.plants, salesInRange(db.sales, range)),
    lowStock: getLowStockPlants(db.plants),
  }
}
