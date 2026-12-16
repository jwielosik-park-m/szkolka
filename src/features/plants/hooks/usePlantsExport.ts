import { useMutation } from '@tanstack/react-query'
import { format } from 'date-fns'
import { getAllPlants } from '@/api/plants'
import { downloadCsv, toCsv } from '@/lib/csv'
import type { PlantListParams } from '@/types/plant'
import { PLANT_COLUMNS } from '../plantColumns'
import type { ColumnVisibility } from './useColumnVisibility'

/** Eksportuje wszystkie przefiltrowane rośliny, nie tylko bieżącą stronę. */
export function usePlantsExport(params: PlantListParams, visibility: ColumnVisibility) {
  return useMutation({
    mutationFn: async () => {
      const { sort, ...filters } = params
      const plants = await getAllPlants(filters, sort)
      const columns = PLANT_COLUMNS.filter(({ id }) => visibility[id]).flatMap(({ csv }) => csv)
      downloadCsv(`rosliny-${format(new Date(), 'yyyy-MM-dd')}.csv`, toCsv(plants, columns))
    },
  })
}
