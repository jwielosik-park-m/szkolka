import { useMemo } from 'react'
import { parseOption } from '@/lib/urlParams'
import { useUrlParams } from '@/lib/useUrlParams'
import { USER_ROLES, type UserFilters, type UserRole } from '@/types/user'

export const ACTIVITY_VALUES = ['aktywni', 'nieaktywni'] as const
export type Activity = (typeof ACTIVITY_VALUES)[number]

export function useUserFilters() {
  const [searchParams, update] = useUrlParams()
  const activity = parseOption(searchParams.get('status'), ACTIVITY_VALUES)

  const filters = useMemo<UserFilters>(
    () => ({
      search: searchParams.get('q') ?? undefined,
      role: parseOption(searchParams.get('rola'), USER_ROLES),
      isActive: activity && activity === 'aktywni',
    }),
    [searchParams, activity],
  )

  return {
    filters,
    activity,
    activeCount: Object.values(filters).filter((value) => value !== undefined).length,
    setSearch: (value: string) => update({ q: value }),
    setRole: (value: UserRole | undefined) => update({ rola: value }),
    setActivity: (value: Activity | undefined) => update({ status: value }),
    clearFilters: () => update({ q: undefined, rola: undefined, status: undefined }),
  }
}

export type UserFiltersState = ReturnType<typeof useUserFilters>
