import { useCallback, useState } from 'react'
import { z } from 'zod'
import { PLANT_COLUMNS } from '../plantColumns'

const STORAGE_KEY = 'park-m:kolumny-roslin'
const visibilitySchema = z.record(z.string(), z.boolean())

export type ColumnVisibility = Record<string, boolean>

const DEFAULT_VISIBILITY: ColumnVisibility = Object.fromEntries(
  PLANT_COLUMNS.map(({ id, hiddenByDefault }) => [id, !hiddenByDefault]),
)

function readVisibility(): ColumnVisibility {
  try {
    const saved = visibilitySchema.parse(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}'))
    return { ...DEFAULT_VISIBILITY, ...saved }
  } catch {
    return DEFAULT_VISIBILITY
  }
}

/** Wybór kolumn należy do osoby, nie do widoku, więc trafia do przeglądarki, a nie do adresu. */
export function useColumnVisibility() {
  const [visibility, setVisibility] = useState(readVisibility)

  const setColumnVisible = useCallback(
    (id: string, isVisible: boolean) => {
      const next = { ...visibility, [id]: isVisible }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setVisibility(next)
    },
    [visibility],
  )

  return { visibility, setColumnVisible }
}
