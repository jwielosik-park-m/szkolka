import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getSalesReport, getStockReport } from '@/api/reports'
import type { DateRange } from '@/types/common'

export function useSalesReport(range: DateRange) {
  return useQuery({
    queryKey: ['reports', 'sales', range],
    queryFn: () => getSalesReport(range),
    placeholderData: keepPreviousData,
  })
}

export function useStockReport(range: DateRange) {
  return useQuery({
    queryKey: ['reports', 'stock', range],
    queryFn: () => getStockReport(range),
    placeholderData: keepPreviousData,
  })
}
