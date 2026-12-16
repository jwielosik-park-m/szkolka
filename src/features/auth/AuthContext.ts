import { createContext } from 'react'
import type { Credentials, Session } from '@/types/auth'

export interface AuthContextValue {
  session: Session | null
  login: (credentials: Credentials, remember: boolean) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
