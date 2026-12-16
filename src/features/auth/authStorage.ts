import { z } from 'zod'
import type { Session } from '@/types/auth'

const STORAGE_KEY = 'park-m:session'

const sessionSchema = z.object({
  email: z.string(),
  displayName: z.string(),
})

function parseSession(raw: string | null): Session | null {
  if (!raw) return null
  try {
    const result = sessionSchema.safeParse(JSON.parse(raw))
    return result.success ? result.data : null
  } catch {
    return null
  }
}

export function readSession(): Session | null {
  return (
    parseSession(localStorage.getItem(STORAGE_KEY)) ??
    parseSession(sessionStorage.getItem(STORAGE_KEY))
  )
}

/** „Zapamiętaj mnie” trzyma sesję po zamknięciu przeglądarki, inaczej znika z kartą. */
export function saveSession(session: Session, remember: boolean): void {
  clearSession()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(STORAGE_KEY, JSON.stringify(session))
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY)
  sessionStorage.removeItem(STORAGE_KEY)
}
