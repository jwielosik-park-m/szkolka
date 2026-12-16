import { set, subDays } from 'date-fns'
import type { User, UserRole } from '@/types/user'

interface UserSeed {
  firstName: string
  lastName: string
  email: string
  role: UserRole
  isActive: boolean
  lastLogin: { daysAgo: number; hours: number; minutes: number } | null
}

const USER_SEEDS: UserSeed[] = [
  { firstName: 'Joanna', lastName: 'Maliszewska', email: 'joanna.maliszewska@park-m.pl', role: 'administrator', isActive: true, lastLogin: { daysAgo: 1, hours: 8, minutes: 4 } },
  { firstName: 'Krzysztof', lastName: 'Borowiec', email: 'krzysztof.borowiec@park-m.pl', role: 'kierownik', isActive: true, lastLogin: { daysAgo: 1, hours: 6, minutes: 47 } },
  { firstName: 'Anna', lastName: 'Nowak', email: 'anna.nowak@park-m.pl', role: 'handlowiec', isActive: true, lastLogin: { daysAgo: 1, hours: 9, minutes: 12 } },
  { firstName: 'Tomasz', lastName: 'Wilczek', email: 'tomasz.wilczek@park-m.pl', role: 'handlowiec', isActive: true, lastLogin: { daysAgo: 2, hours: 14, minutes: 31 } },
  { firstName: 'Monika', lastName: 'Jaworska', email: 'monika.jaworska@park-m.pl', role: 'handlowiec', isActive: true, lastLogin: { daysAgo: 1, hours: 15, minutes: 55 } },
  { firstName: 'Piotr', lastName: 'Śliwa', email: 'piotr.sliwa@park-m.pl', role: 'magazynier', isActive: true, lastLogin: { daysAgo: 1, hours: 6, minutes: 2 } },
  { firstName: 'Łukasz', lastName: 'Kasprzak', email: 'lukasz.kasprzak@park-m.pl', role: 'magazynier', isActive: true, lastLogin: { daysAgo: 5, hours: 6, minutes: 10 } },
  { firstName: 'Grażyna', lastName: 'Ostrowska', email: 'grazyna.ostrowska@park-m.pl', role: 'handlowiec', isActive: false, lastLogin: { daysAgo: 143, hours: 12, minutes: 20 } },
  { firstName: 'Kamil', lastName: 'Zięba', email: 'kamil.zieba@park-m.pl', role: 'magazynier', isActive: true, lastLogin: null },
]

export function createUsers(today: Date): User[] {
  return USER_SEEDS.map(({ lastLogin, ...user }, index) => ({
    ...user,
    id: `u-${index + 1}`,
    lastLoginAt: lastLogin
      ? set(subDays(today, lastLogin.daysAgo), {
          hours: lastLogin.hours,
          minutes: lastLogin.minutes,
          seconds: 0,
          milliseconds: 0,
        }).toISOString()
      : null,
  }))
}
