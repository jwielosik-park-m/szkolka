import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './useAuth'

export function RequireAuth() {
  const { session } = useAuth()
  const { pathname, search } = useLocation()

  if (!session) {
    return <Navigate to="/login" replace state={{ from: `${pathname}${search}` }} />
  }
  return <Outlet />
}
