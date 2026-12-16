import { describe, expect, it } from 'vitest'
import { isValidEan13 } from '@/lib/ean'
import { sumBy } from '@/lib/money'
import { OPEN_RESERVATION_STATUSES } from '@/types/reservation'
import { createDatabase } from './createDatabase'

const TODAY = new Date(2026, 2, 16)
const db = createDatabase(TODAY)

describe('dane przykładowe', () => {
  it('są identyczne przy każdym wygenerowaniu', () => {
    expect(createDatabase(TODAY)).toEqual(db)
  })

  it('mają zamówioną liczebność', () => {
    expect(db.plants.length).toBeGreaterThanOrEqual(80)
    expect(db.plants.length).toBeLessThanOrEqual(120)
    expect(db.reservations.length).toBeGreaterThanOrEqual(20)
    expect(db.reservations.length).toBeLessThanOrEqual(30)
    expect(db.customers.length).toBeGreaterThanOrEqual(15)
    expect(db.customers.length).toBeLessThanOrEqual(25)
    expect(db.users.length).toBeGreaterThanOrEqual(8)
    expect(db.users.length).toBeLessThanOrEqual(10)
  })

  it('mają poprawne i niepowtarzalne kody', () => {
    expect(db.plants.filter(({ ean }) => !isValidEan13(ean))).toEqual([])
    expect(new Set(db.plants.map(({ ean }) => ean)).size).toBe(db.plants.length)
    expect(new Set(db.plants.map(({ sku }) => sku)).size).toBe(db.plants.length)
  })

  it('zawierają każdy status rośliny', () => {
    expect(new Set(db.plants.map(({ status }) => status)).size).toBe(4)
  })

  it('stany rośliny zgadzają się z lokalizacjami i otwartymi rezerwacjami', () => {
    const openItems = db.reservations
      .filter(({ status }) => OPEN_RESERVATION_STATUSES.includes(status))
      .flatMap(({ items }) => items)

    for (const { id, stock, locations } of db.plants) {
      const reservedInOrders = sumBy(
        openItems.filter(({ plant }) => plant.id === id),
        ({ quantity }) => quantity,
      )
      expect(stock.reserved).toBe(reservedInOrders)
      expect(stock.available).toBe(stock.total - stock.reserved)
      expect(stock.available).toBeGreaterThanOrEqual(0)
      expect(sumBy(locations, ({ total }) => total)).toBe(stock.total)
      expect(sumBy(locations, ({ reserved }) => reserved)).toBe(stock.reserved)
    }
  })

  it('historia sprzedaży nie sięga w przyszłość', () => {
    expect(db.sales.length).toBeGreaterThan(1000)
    expect(db.sales.filter(({ date }) => date > '2026-03-16')).toEqual([])
  })
})
