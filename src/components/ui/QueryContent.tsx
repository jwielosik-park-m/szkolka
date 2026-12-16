import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { NotFoundError } from '@/api/errors'
import { ErrorState } from './ErrorState'

interface QueryContentProps<T> {
  query: UseQueryResult<T>
  loading: ReactNode
  /** Widok, gdy rekord nie istnieje. */
  notFound?: ReactNode
  children: (data: T) => ReactNode
}

/** Wspólna obsługa ładowania i błędu. Pustą listę obsługuje widok, bo tylko on zna powód. */
export function QueryContent<T>({ query, loading, notFound, children }: QueryContentProps<T>) {
  if (query.data !== undefined) return children(query.data)
  if (notFound && query.error instanceof NotFoundError) return notFound
  if (query.isError) {
    return <ErrorState onRetry={() => void query.refetch()} isRetrying={query.isFetching} />
  }
  return loading
}
