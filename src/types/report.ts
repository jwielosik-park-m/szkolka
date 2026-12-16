import type { IsoDate } from './common'
import type { Plant, PlantGroup, PlantStatus, PlantSummary } from './plant'
import type { Reservation } from './reservation'

/** Sprzedaż jednej pozycji w jednym dniu. */
export interface SaleRecord {
  plantId: string
  date: IsoDate
  quantity: number
  /** Wartość netto. */
  value: number
}

export interface GroupSales {
  group: PlantGroup
  salesValue: number
  soldQuantity: number
  reservationsValue: number
}

export interface MonthlyValue {
  /** Miesiąc w formacie `yyyy-MM`. */
  month: string
  value: number
}

export interface TopPlant {
  plant: PlantSummary
  quantity: number
  value: number
}

export interface SalesReport {
  salesValue: number
  soldQuantity: number
  /** Nieanulowane rezerwacje utworzone w wybranym okresie. */
  reservationsValue: number
  reservationsCount: number
  byGroup: GroupSales[]
  byMonth: MonthlyValue[]
  topPlants: TopPlant[]
}

export interface GroupStockValue {
  group: PlantGroup
  quantity: number
  value: number
}

export interface PlantRotation {
  plant: PlantSummary
  status: PlantStatus
  soldQuantity: number
  stock: number
  /** Ile razy sprzedano obecny stan w wybranym okresie. null przy pustym stanie. */
  rotation: number | null
}

export interface StockReport {
  valueByGroup: GroupStockValue[]
  rotation: PlantRotation[]
  lowStock: Plant[]
}

export interface MonthlySalesComparison {
  month: string
  value: number
  previousYearValue: number
}

export interface DashboardSummary {
  plantCount: number
  stockQuantity: number
  /** Stan łączny wyceniony w cenach netto. */
  stockValue: number
  openReservationsCount: number
  openReservationsValue: number
  lowStockCount: number
  salesByMonth: MonthlySalesComparison[]
  upcomingPickups: Reservation[]
  lowStockPlants: Plant[]
}
