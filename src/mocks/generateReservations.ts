import { addDays, formatISO, isSunday } from 'date-fns'
import { roundMoney, sumBy } from '@/lib/money'
import { toPlantSummary } from '@/lib/plant'
import type { IsoDate } from '@/types/common'
import type { Customer } from '@/types/customer'
import {
  OPEN_RESERVATION_STATUSES,
  type Reservation,
  type ReservationItem,
  type ReservationStatus,
} from '@/types/reservation'
import type { User } from '@/types/user'
import { CONTAINER_PROFILES } from './containerProfiles'
import type { PlantDraft } from './generatePlants'
import type { Random } from './random'

interface StatusPlan {
  status: ReservationStatus
  count: number
  /** Przesunięcia w dniach względem dzisiaj. */
  created: readonly [min: number, max: number]
  pickup: readonly [min: number, max: number]
}

const STATUS_PLANS: StatusPlan[] = [
  { status: 'w-kompletacji', count: 4, created: [-30, -8], pickup: [-1, 3] },
  { status: 'potwierdzona', count: 7, created: [-25, -4], pickup: [1, 20] },
  { status: 'nowa', count: 6, created: [-5, 0], pickup: [6, 45] },
  { status: 'wydana', count: 8, created: [-90, -35], pickup: [-30, -1] },
  { status: 'anulowana', count: 3, created: [-60, -20], pickup: [-10, 15] },
]

const NOTES = [
  'Klient odbiera własnym transportem, prosi o palety jednorazowe.',
  'Zadzwonić dzień przed odbiorem.',
  'Faktura na inny adres niż dostawa.',
  'Dopuszcza zamianę odmiany po uzgodnieniu.',
  'Wybrać sztuki równe, do nasadzeń w szpalerze.',
  'Odbiór tylko do godziny 12:00.',
  'Załadunek windą, brak rampy.',
]

const FIRST_NUMBER = 1180
/** Jedna pozycja rezerwacji zabiera najwyżej taką część wolnego stanu. */
const MAX_SHARE_OF_STOCK = 0.35

function toIsoDate(date: Date): IsoDate {
  return formatISO(date, { representation: 'date' })
}

/** W niedziele szkółka nie wydaje towaru. */
function toWorkingDay(date: Date): Date {
  return isSunday(date) ? addDays(date, 1) : date
}

function createQuantity(draft: PlantDraft, free: number, random: Random): number {
  const { order, orderStep } = CONTAINER_PROFILES[draft.container]
  const wanted = Math.round(random.int(...order) / orderStep) * orderStep
  return Math.min(Math.max(wanted, 1), Math.floor(free * MAX_SHARE_OF_STOCK))
}

export interface GeneratedReservations {
  reservations: Reservation[]
  /** Suma sztuk w otwartych rezerwacjach, kluczem jest id rośliny. */
  reservedByPlant: Map<string, number>
}

export function createReservations(
  drafts: PlantDraft[],
  customers: Customer[],
  users: User[],
  today: Date,
  random: Random,
): GeneratedReservations {
  const salespeople = users.filter((user) => user.role === 'handlowiec' && user.isActive)
  const reservedByPlant = new Map<string, number>()

  const createItems = (customer: Customer, isOpen: boolean): ReservationItem[] => {
    const inStock = drafts.filter(({ total }) => total > 0)
    return random.sample(inStock, random.int(2, 7)).flatMap((draft) => {
      const alreadyReserved = reservedByPlant.get(draft.id) ?? 0
      const quantity = createQuantity(draft, draft.total - alreadyReserved, random)
      if (quantity < 1) return []
      if (isOpen) reservedByPlant.set(draft.id, alreadyReserved + quantity)

      const unitPrice = customer.priceList === 'hurt' ? draft.priceWholesale : draft.priceNet
      return [
        {
          plant: toPlantSummary(draft),
          quantity,
          unitPrice,
          value: roundMoney(quantity * unitPrice),
        },
      ]
    })
  }

  const createReservation = ({ status, created, pickup }: StatusPlan) => {
    const customer = random.pick(customers)
    const salesperson = random.pick(salespeople)
    const items = createItems(customer, OPEN_RESERVATION_STATUSES.includes(status))
    return {
      customer: { id: customer.id, name: customer.name },
      salesperson: { id: salesperson.id, name: `${salesperson.firstName} ${salesperson.lastName}` },
      createdAt: toIsoDate(addDays(today, random.int(...created))),
      pickupDate: toIsoDate(toWorkingDay(addDays(today, random.int(...pickup)))),
      items,
      value: roundMoney(sumBy(items, (item) => item.value)),
      status,
      notes: random.chance(0.5) ? random.pick(NOTES) : null,
    }
  }

  const reservations = STATUS_PLANS.flatMap((plan) =>
    Array.from({ length: plan.count }, () => createReservation(plan)),
  )
    .filter(({ items }) => items.length > 0)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((reservation, index): Reservation => {
      const sequence = FIRST_NUMBER + index
      return {
        ...reservation,
        id: String(sequence),
        number: `REZ/${reservation.createdAt.slice(0, 4)}/${sequence}`,
      }
    })

  return { reservations, reservedByPlant }
}
