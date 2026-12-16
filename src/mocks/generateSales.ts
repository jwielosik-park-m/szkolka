import { addDays, formatISO, getMonth, isSunday, startOfMonth, subMonths } from 'date-fns'
import { roundMoney } from '@/lib/money'
import type { Plant } from '@/types/plant'
import type { SaleRecord } from '@/types/report'
import type { Reservation } from '@/types/reservation'
import { CONTAINER_PROFILES, getSeasonality } from './containerProfiles'
import type { Random } from './random'

/** Bieżący miesiąc i 23 poprzednie: tyle wymaga porównanie rok do roku. */
const MONTHS_OF_HISTORY = 24
const YEARLY_GROWTH = 1.09

function createPlantSales(plant: Plant, today: Date, random: Random): SaleRecord[] {
  const [minStock, maxStock] = CONTAINER_PROFILES[plant.container].stock
  // Popularność: od pozycji, które zalegają, po takie, które rotują dwa razy w roku.
  const yearlyQuantity = ((minStock + maxStock) / 2) * (0.25 + random.next() * 1.75)

  return Array.from({ length: MONTHS_OF_HISTORY }, (_, monthsAgo) => {
    const month = startOfMonth(subMonths(today, monthsAgo))
    const growth = monthsAgo < 12 ? YEARLY_GROWTH : 1
    const noise = 0.7 + random.next() * 0.6
    const monthlyQuantity =
      yearlyQuantity * getSeasonality(plant.container, getMonth(month)) * growth * noise
    const salesCount = random.int(1, 3)
    const quantity = Math.round(monthlyQuantity / salesCount)

    return Array.from({ length: salesCount }, () => {
      const day = addDays(month, random.int(0, 26))
      return { day: isSunday(day) ? addDays(day, 1) : day, quantity }
    })
  })
    .flat()
    .filter(({ day, quantity }) => quantity > 0 && day <= today)
    .map(({ day, quantity }) => ({
      plantId: plant.id,
      date: formatISO(day, { representation: 'date' }),
      quantity,
      value: roundMoney(quantity * plant.priceWholesale),
    }))
}

/** Historia sprzedaży: sprzedaż bieżąca i wydane rezerwacje. */
export function createSales(
  plants: Plant[],
  reservations: Reservation[],
  today: Date,
  random: Random,
): SaleRecord[] {
  const directSales = plants.flatMap((plant) => createPlantSales(plant, today, random))
  const issuedReservations = reservations
    .filter(({ status }) => status === 'wydana')
    .flatMap(({ items, pickupDate }) =>
      items.map(({ plant, quantity, value }) => ({
        plantId: plant.id,
        date: pickupDate,
        quantity,
        value,
      })),
    )
  return [...directSales, ...issuedReservations]
}
