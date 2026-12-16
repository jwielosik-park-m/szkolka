import { matchesSearch } from '@/lib/text'
import { db } from '@/mocks/db'
import type { User, UserFilters, UserInput } from '@/types/user'
import { delay } from './delay'
import { ConflictError, NotFoundError } from './errors'
import { sortItems } from './listUtils'

export function filterUsers(
  users: readonly User[],
  { search, role, isActive }: UserFilters,
): User[] {
  return users.filter(
    (user) =>
      (!role || user.role === role) &&
      (isActive === undefined || user.isActive === isActive) &&
      (!search || matchesSearch(search, [user.firstName, user.lastName, user.email])),
  )
}

function assertEmailIsFree(email: string, ownerId?: string): void {
  const isTaken = db.users.some(
    (user) => user.id !== ownerId && user.email.toLowerCase() === email.toLowerCase(),
  )
  if (isTaken) throw new ConflictError('Ten adres e-mail ma już inny użytkownik')
}

export async function getUsers(filters: UserFilters = {}): Promise<User[]> {
  await delay()
  return sortItems(
    filterUsers(db.users, filters),
    { field: 'name', direction: 'asc' },
    { name: ({ firstName, lastName }) => `${lastName} ${firstName}` },
  )
}

export async function createUser(input: UserInput): Promise<User> {
  await delay()
  assertEmailIsFree(input.email)
  const user: User = { ...input, id: `u-${db.users.length + 1}`, lastLoginAt: null }
  db.users = [...db.users, user]
  return user
}

export async function updateUser(id: string, input: UserInput): Promise<User> {
  await delay()
  const current = db.users.find((user) => user.id === id)
  if (!current) throw new NotFoundError(`Nie ma użytkownika o identyfikatorze ${id}`)
  assertEmailIsFree(input.email, id)

  const updated: User = { ...current, ...input }
  db.users = db.users.map((user) => (user.id === id ? updated : user))
  return updated
}
