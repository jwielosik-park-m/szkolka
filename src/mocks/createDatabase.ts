import type { Customer } from '@/types/customer'
import type { Plant } from '@/types/plant'
import type { SaleRecord } from '@/types/report'
import type { Reservation } from '@/types/reservation'
import type { Location } from '@/types/stock'
import type { User } from '@/types/user'
import { CUSTOMERS } from './customers'
import { createPlantDrafts, finalizePlant } from './generatePlants'
import { createReservations } from './generateReservations'
import { createSales } from './generateSales'
import { LOCATIONS } from './locations'
import { createRandom } from './random'
import { createUsers } from './users'

export interface Database {
  /** Dzień, względem którego policzono wszystkie daty. */
  today: Date
  plants: Plant[]
  locations: Location[]
  customers: Customer[]
  users: User[]
  reservations: Reservation[]
  sales: SaleRecord[]
}

// Osobne seedy: zmiana jednego generatora nie przestawia danych z pozostałych.
const SEEDS = { plants: 1101, reservations: 2202, sales: 3303 }

export function createDatabase(today: Date): Database {
  const users = createUsers(today)
  const drafts = createPlantDrafts(createRandom(SEEDS.plants))
  const { reservations, reservedByPlant } = createReservations(
    drafts,
    CUSTOMERS,
    users,
    today,
    createRandom(SEEDS.reservations),
  )
  const plants = drafts.map((draft) => finalizePlant(draft, reservedByPlant.get(draft.id) ?? 0))
  const sales = createSales(plants, reservations, today, createRandom(SEEDS.sales))

  return { today, plants, locations: LOCATIONS, customers: CUSTOMERS, users, reservations, sales }
}
