import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getCustomers } from '@/api/customers'
import { getReservation, getReservations } from '@/api/reservations'
import { getUsers } from '@/api/users'
import type { ReservationListParams } from '@/types/reservation'

export function useReservations(params: ReservationListParams) {
  return useQuery({
    queryKey: ['reservations', 'list', params],
    queryFn: () => getReservations(params),
    placeholderData: keepPreviousData,
  })
}

export function useReservation(id: string) {
  return useQuery({
    queryKey: ['reservations', 'details', id],
    queryFn: () => getReservation(id),
  })
}

export function useCustomers() {
  return useQuery({ queryKey: ['customers'], queryFn: getCustomers })
}

export function useSalespeople() {
  return useQuery({
    queryKey: ['users', { role: 'handlowiec' }],
    queryFn: () => getUsers({ role: 'handlowiec' }),
  })
}
