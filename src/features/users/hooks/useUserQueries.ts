import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createUser, getUsers, updateUser } from '@/api/users'
import type { User, UserFilters, UserInput } from '@/types/user'

export function useUsers(filters: UserFilters) {
  return useQuery({
    queryKey: ['users', filters],
    queryFn: () => getUsers(filters),
    placeholderData: keepPreviousData,
  })
}

/** Bez użytkownika tworzy nowe konto, z użytkownikiem zapisuje zmiany. */
export function useSaveUser(user: User | null) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: UserInput) => (user ? updateUser(user.id, input) : createUser(input)),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  })
}
