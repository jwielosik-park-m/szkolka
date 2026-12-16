import { QueryClient } from '@tanstack/react-query'
import { NotFoundError } from '@/api/errors'

const MAX_RETRIES = 1

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      // Brakującego rekordu nie przywróci ponowna próba.
      retry: (failureCount, error) =>
        !(error instanceof NotFoundError) && failureCount < MAX_RETRIES,
      refetchOnWindowFocus: false,
    },
  },
})
