import { db } from '@/mocks/db'
import type { Customer } from '@/types/customer'
import { delay } from './delay'
import { sortItems } from './listUtils'

export async function getCustomers(): Promise<Customer[]> {
  await delay()
  return sortItems(db.customers, { field: 'name', direction: 'asc' }, { name: ({ name }) => name })
}
