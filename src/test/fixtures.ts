import type { Plant } from '@/types/plant'
import type { Reservation } from '@/types/reservation'

export function buildPlant(overrides: Partial<Plant> = {}): Plant {
  return {
    id: 'r-001',
    ean: '5901234123457',
    sku: 'THU-OCC-SMA-C5',
    namePl: 'Żywotnik zachodni',
    nameLatin: 'Thuja occidentalis',
    cultivar: 'Smaragd',
    group: 'iglaste',
    container: 'C5',
    size: '80–100 cm',
    form: 'kolumnowa',
    priceNet: 34,
    priceGross: 36.72,
    priceWholesale: 26.52,
    vatRate: 0.08,
    stock: { total: 100, reserved: 20, available: 80, minimum: 30 },
    locations: [{ locationId: 'kwatera-a1', locationName: 'Kwatera A1', total: 100, reserved: 20 }],
    season: 'marzec–listopad',
    status: 'dostepna',
    ...overrides,
  }
}

export function buildReservation(overrides: Partial<Reservation> = {}): Reservation {
  return {
    id: '1180',
    number: 'REZ/2026/1180',
    customer: { id: 'k-01', name: 'Centrum Ogrodnicze Pod Lipami' },
    salesperson: { id: 'u-3', name: 'Anna Nowak' },
    createdAt: '2026-03-01',
    pickupDate: '2026-03-20',
    items: [{ plant: buildPlant(), quantity: 10, unitPrice: 26.52, value: 265.2 }],
    value: 265.2,
    status: 'nowa',
    notes: null,
    ...overrides,
  }
}
