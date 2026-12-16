import { useCallback } from 'react'
import { useSearchParams } from 'react-router'

export const PAGE_PARAM = 'strona'

export type UrlParamChanges = Record<string, string | undefined>

/** Filtry w adresie strony. Każda zmiana filtra wraca na pierwszą stronę listy. */
export function useUrlParams(): [URLSearchParams, (changes: UrlParamChanges) => void] {
  const [searchParams, setSearchParams] = useSearchParams()

  const update = useCallback(
    (changes: UrlParamChanges) => {
      const isPageChange = PAGE_PARAM in changes
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          if (!isPageChange) next.delete(PAGE_PARAM)
          for (const [name, value] of Object.entries(changes)) {
            if (value) next.set(name, value)
            else next.delete(name)
          }
          return next
        },
        { replace: !isPageChange, preventScrollReset: !isPageChange },
      )
    },
    [setSearchParams],
  )

  return [searchParams, update]
}
