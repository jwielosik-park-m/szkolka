import { describe, expect, it } from 'vitest'
import { buildPlant } from '@/test/fixtures'
import type { PlantFilters } from '@/types/plant'
import { filterPlants, sortPlants } from './plantQuery'

const thuja = buildPlant({ id: 'thuja' })
const lavender = buildPlant({
  id: 'lavender',
  ean: '4006381333931',
  sku: 'LAV-ANG-HID-P9',
  namePl: 'Lawenda wąskolistna',
  nameLatin: 'Lavandula angustifolia',
  cultivar: 'Hidcote',
  group: 'byliny',
  container: 'P9',
  priceNet: 4.9,
  stock: { total: 100, reserved: 0, available: 100, minimum: 360 },
  locations: [
    { locationId: 'tunel-1', locationName: 'Tunel 1', total: 60, reserved: 0 },
    { locationId: 'tunel-2', locationName: 'Tunel 2', total: 40, reserved: 0 },
  ],
  status: 'niski-stan',
})
const hawthorn = buildPlant({
  id: 'hawthorn',
  ean: '5900000100376',
  sku: 'CRA-MED-PAU-BAL',
  namePl: 'Głóg pośredni',
  nameLatin: 'Crataegus × media',
  cultivar: "Paul's Scarlet",
  group: 'drzewa-lisciaste',
  container: 'balot',
  priceNet: 285,
  stock: { total: 5, reserved: 5, available: 0, minimum: 9 },
  locations: [{ locationId: 'pole-polnocne', locationName: 'Pole Północne', total: 5, reserved: 5 }],
  status: 'brak',
})
const PLANTS = [thuja, lavender, hawthorn]

const idsFor = (filters: PlantFilters) => filterPlants(PLANTS, filters).map(({ id }) => id)

describe('filterPlants', () => {
  it('bez filtrów zwraca wszystko', () => {
    expect(idsFor({})).toEqual(['thuja', 'lavender', 'hawthorn'])
  })

  it.each<[string, PlantFilters, string[]]>([
    ['nazwa polska', { search: 'lawenda' }, ['lavender']],
    ['nazwa bez polskich znaków', { search: 'zywotnik' }, ['thuja']],
    ['litera ł bez znaku', { search: 'glog' }, ['hawthorn']],
    ['nazwa łacińska', { search: 'Crataegus' }, ['hawthorn']],
    ['odmiana bez apostrofu', { search: 'pauls scarlet' }, ['hawthorn']],
    ['EAN', { search: '4006381333931' }, ['lavender']],
    ['fragment SKU', { search: 'thu-occ' }, ['thuja']],
    ['słowa z różnych pól', { search: 'smaragd c5 zachodni' }, ['thuja']],
    ['spacje na brzegach', { search: '  hidcote ' }, ['lavender']],
    ['brak trafień', { search: 'smaragd p9' }, []],
  ])('szuka: %s', (_name, filters, expected) => {
    expect(idsFor(filters)).toEqual(expected)
  })

  it.each<[string, PlantFilters, string[]]>([
    ['grupa', { group: 'byliny' }, ['lavender']],
    ['pojemnik', { container: 'balot' }, ['hawthorn']],
    ['status', { status: 'niski-stan' }, ['lavender']],
    ['druga lokalizacja rośliny', { locationId: 'tunel-2' }, ['lavender']],
    ['cena od, granica włącznie', { priceFrom: 34 }, ['thuja', 'hawthorn']],
    ['cena do, granica włącznie', { priceTo: 34 }, ['thuja', 'lavender']],
    ['zakres ceny', { priceFrom: 10, priceTo: 100 }, ['thuja']],
    ['cena do zera', { priceTo: 0 }, []],
    ['tylko dostępne', { onlyAvailable: true }, ['thuja', 'lavender']],
  ])('filtruje: %s', (_name, filters, expected) => {
    expect(idsFor(filters)).toEqual(expected)
  })

  it('łączy filtry spójnikiem „i”', () => {
    expect(idsFor({ onlyAvailable: true, priceTo: 10, search: 'lavandula' })).toEqual(['lavender'])
    expect(idsFor({ group: 'byliny', container: 'C5' })).toEqual([])
  })
})

describe('sortPlants', () => {
  it('sortuje nazwy po polsku, więc „Ż” jest na końcu', () => {
    const sorted = sortPlants(PLANTS, { field: 'namePl', direction: 'asc' })
    expect(sorted.map(({ id }) => id)).toEqual(['hawthorn', 'lavender', 'thuja'])
  })

  it('sortuje ceny jak liczby, malejąco', () => {
    const sorted = sortPlants(PLANTS, { field: 'priceNet', direction: 'desc' })
    expect(sorted.map(({ priceNet }) => priceNet)).toEqual([285, 34, 4.9])
  })

  it('sortuje pojemniki według wielkości, nie alfabetu', () => {
    const plants = [
      buildPlant({ container: 'C10' }),
      buildPlant({ container: 'P9' }),
      buildPlant({ container: 'C2' }),
    ]
    const sorted = sortPlants(plants, { field: 'container', direction: 'asc' })
    expect(sorted.map(({ container }) => container)).toEqual(['P9', 'C2', 'C10'])
  })

  it('nie zmienia wejściowej tablicy', () => {
    const input = [...PLANTS]
    sortPlants(input, { field: 'available', direction: 'asc' })
    expect(input).toEqual(PLANTS)
  })

  it('bez sortowania zachowuje kolejność', () => {
    expect(sortPlants(PLANTS)).toEqual(PLANTS)
  })
})
