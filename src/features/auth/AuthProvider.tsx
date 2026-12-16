import { useQueryClient } from '@tanstack/react-query'
import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { login as requestLogin } from '@/api/auth'
import type { Credentials } from '@/types/auth'
import { AuthContext, type AuthContextValue } from './AuthContext'
import { clearSession, readSession, saveSession } from './authStorage'

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const [session, setSession] = useState(readSession)

  const login = useCallback(async (credentials: Credentials, remember: boolean) => {
    const nextSession = await requestLogin(credentials)
    saveSession(nextSession, remember)
    setSession(nextSession)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setSession(null)
    // Następna osoba na tym komputerze nie powinna zobaczyć danych z pamięci podręcznej.
    queryClient.clear()
  }, [queryClient])

  const value = useMemo<AuthContextValue>(
    () => ({ session, login, logout }),
    [session, login, logout],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
