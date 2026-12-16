import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getPlant, getPlants } from '@/api/plants'
import { getReservations } from '@/api/reservations'
import type { PlantListParams } from '@/types/plant'

const RESERVATIONS_LIMIT = 50

export function usePlants(params: PlantListParams) {
  return useQuery({
    queryKey: ['plants', 'list', params],
    queryFn: () => getPlants(params),
    placeholderData: keepPreviousData,
  })
}

export function usePlant(id: string) {
  return useQuery({ queryKey: ['plants', 'details', id], queryFn: () => getPlant(id) })
}

export function usePlantReservations(plantId: string) {
  return useQuery({
    queryKey: ['reservations', 'by-plant', plantId],
    queryFn: () =>
      getReservations({
        plantId,
        page: 1,
        pageSize: RESERVATIONS_LIMIT,
        sort: { field: 'pickupDate', direction: 'desc' },
      }),
  })
}
