import { useCallback, useState } from 'react'

const STORAGE_KEY = 'park-m:sidebar-collapsed'

export function useSidebarCollapsed(): [boolean, () => void] {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(STORAGE_KEY) === 'true')

  const toggle = useCallback(() => {
    const next = !collapsed
    localStorage.setItem(STORAGE_KEY, String(next))
    setCollapsed(next)
  }, [collapsed])

  return [collapsed, toggle]
}
