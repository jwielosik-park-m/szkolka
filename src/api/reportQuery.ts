import { eachMonthOfInterval, format, parseISO } from 'date-fns'
import { roundMoney, sumBy } from '@/lib/money'
import { isLowStock, toPlantSummary } from '@/lib/plant'
import type { DateRange } from '@/types/common'
import { PLANT_GROUPS, type Plant } from '@/types/plant'
import type {
  GroupSales,
  GroupStockValue,
  MonthlyValue,
  PlantRotation,
  SaleRecord,
  TopPlant,
} from '@/types/report'
import type { Reservation } from '@/types/reservation'

const TOP_PLANTS_COUNT = 10

interface SoldTotals {
  quantity: number
  value: number
}

const NOTHING_SOLD: SoldTotals = { quantity: 0, value: 0 }

export function sumMoney<T>(items: readonly T[], getValue: (item: T) => number): number {
  return roundMoney(sumBy(items, getValue))
}

export function salesInRange(sales: readonly SaleRecord[], { from, to }: DateRange): SaleRecord[] {
  return sales.filter(({ date }) => date >= from && date <= to)
}

/** Nieanulowane rezerwacje utworzone w podanym okresie. */
export function reservationsInRange(
  reservations: readonly Reservation[],
  { from, to }: DateRange,
): Reservation[] {
  return reservations.filter(
    ({ createdAt, status }) => status !== 'anulowana' && createdAt >= from && createdAt <= to,
  )
}

function sumSalesByPlant(sales: readonly SaleRecord[]): Map<string, SoldTotals> {
  const totals = new Map<string, SoldTotals>()
  for (const { plantId, quantity, value } of sales) {
    const current = totals.get(plantId) ?? NOTHING_SOLD
    totals.set(plantId, { quantity: current.quantity + quantity, value: current.value + value })
  }
  return totals
}

export function getSalesByGroup(
  plants: readonly Plant[],
  sales: readonly SaleRecord[],
  reservations: readonly Reservation[],
): GroupSales[] {
  const soldByPlant = sumSalesByPlant(sales)
  const reservedItems = reservations.flatMap(({ items }) => items)

  return PLANT_GROUPS.map((group) => {
    const sold = plants
      .filter((plant) => plant.group === group)
      .map(({ id }) => soldByPlant.get(id) ?? NOTHING_SOLD)
    return {
      group,
      salesValue: sumMoney(sold, ({ value }) => value),
      soldQuantity: sumBy(sold, ({ quantity }) => quantity),
      reservationsValue: sumMoney(
        reservedItems.filter(({ plant }) => plant.group === group),
        ({ value }) => value,
      ),
    }
  })
}

/** Miesiące bez sprzedaży też są na liście, z wartością 0. */
export function getSalesByMonth(
  sales: readonly SaleRecord[],
  { from, to }: DateRange,
): MonthlyValue[] {
  const valueByMonth = new Map<string, number>()
  for (const { date, value } of sales) {
    const month = date.slice(0, 7)
    valueByMonth.set(month, (valueByMonth.get(month) ?? 0) + value)
  }
  return eachMonthOfInterval({ start: parseISO(from), end: parseISO(to) }).map((date) => {
    const month = format(date, 'yyyy-MM')
    return { month, value: roundMoney(valueByMonth.get(month) ?? 0) }
  })
}

export function getTopPlants(plants: readonly Plant[], sales: readonly SaleRecord[]): TopPlant[] {
  const soldByPlant = sumSalesByPlant(sales)
  return plants
    .flatMap((plant) => {
      const sold = soldByPlant.get(plant.id)
      return sold
        ? [{ plant: toPlantSummary(plant), quantity: sold.quantity, value: roundMoney(sold.value) }]
        : []
    })
    .sort((a, b) => b.value - a.value)
    .slice(0, TOP_PLANTS_COUNT)
}

export function getStockValueByGroup(plants: readonly Plant[]): GroupStockValue[] {
  return PLANT_GROUPS.map((group) => {
    const inGroup = plants.filter((plant) => plant.group === group)
    return {
      group,
      quantity: sumBy(inGroup, ({ stock }) => stock.total),
      value: sumMoney(inGroup, ({ stock, priceNet }) => stock.total * priceNet),
    }
  })
}

/** Od najszybciej rotujących. Pozycje z pustym stanem nie mają rotacji i są na końcu. */
export function getPlantRotation(
  plants: readonly Plant[],
  sales: readonly SaleRecord[],
): PlantRotation[] {
  const soldByPlant = sumSalesByPlant(sales)
  return plants
    .map((plant) => {
      const { quantity } = soldByPlant.get(plant.id) ?? NOTHING_SOLD
      const stock = plant.stock.total
      return {
        plant: toPlantSummary(plant),
        status: plant.status,
        soldQuantity: quantity,
        stock,
        rotation: stock > 0 ? quantity / stock : null,
      }
    })
    .sort((a, b) => (b.rotation ?? -1) - (a.rotation ?? -1))
}

/** Najpierw te, którym najwięcej brakuje do stanu minimalnego. */
export function getLowStockPlants(plants: readonly Plant[]): Plant[] {
  const fillLevel = ({ stock }: Plant) => stock.available / stock.minimum
  return plants.filter(isLowStock).sort((a, b) => fillLevel(a) - fillLevel(b))
}
