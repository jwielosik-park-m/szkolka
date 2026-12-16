import { describe, expect, it } from 'vitest'
import { paginate, sortItems } from './listUtils'

const NUMBERS = [1, 2, 3, 4, 5]

describe('paginate', () => {
  it.each([
    [1, [1, 2], 1],
    [3, [5], 3],
    [99, [5], 3],
    [0, [1, 2], 1],
  ])('strona %i', (page, items, expectedPage) => {
    expect(paginate(NUMBERS, { page, pageSize: 2 })).toEqual({
      items,
      total: 5,
      page: expectedPage,
      pageSize: 2,
    })
  })

  it('pusta lista ma jedną pustą stronę', () => {
    expect(paginate([], { page: 4, pageSize: 10 })).toEqual({
      items: [],
      total: 0,
      page: 1,
      pageSize: 10,
    })
  })
})

describe('sortItems', () => {
  it('przy równych wartościach zachowuje kolejność', () => {
    const items = [
      { id: 'a', price: 5 },
      { id: 'b', price: 5 },
      { id: 'c', price: 1 },
    ]
    const sorted = sortItems(items, { field: 'price', direction: 'asc' }, { price: (x) => x.price })
    expect(sorted.map(({ id }) => id)).toEqual(['c', 'a', 'b'])
  })
})
