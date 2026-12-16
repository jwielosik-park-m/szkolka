import type { IsoDateTime } from './common'

export const USER_ROLES = ['administrator', 'kierownik', 'handlowiec', 'magazynier'] as const
export type UserRole = (typeof USER_ROLES)[number]

export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  role: UserRole
  isActive: boolean
  /** null: konto założone, ale jeszcze nieużyte. */
  lastLoginAt: IsoDateTime | null
}

/** Dane z formularza dodawania i edycji. */
export type UserInput = Omit<User, 'id' | 'lastLoginAt'>

export interface UserFilters {
  search?: string
  role?: UserRole
  isActive?: boolean
}
