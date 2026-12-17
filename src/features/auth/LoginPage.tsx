import { Navigate, useLocation } from 'react-router'
import { Brand } from '@/components/Brand'
import { LoginForm } from './components/LoginForm'
import { useAuth } from './useAuth'

/** Adres, z którego przekierował RequireAuth. Stan nawigacji jest nietypowany, stąd sprawdzenie. */
function getReturnPath(state: unknown): string {
  if (typeof state === 'object' && state !== null && 'from' in state && typeof state.from === 'string') {
    return state.from
  }
  return '/'
}

export function LoginPage() {
  const { session } = useAuth()
  const location = useLocation()

  if (session) {
    return <Navigate to={getReturnPath(location.state)} replace />
  }

  return (
    <main className="flex min-h-dvh flex-col bg-surface lg:flex-row">
      <title>Logowanie | Park-M</title>
      <div className="relative h-32 shrink-0 bg-leaf-900 sm:h-44 lg:order-last lg:h-auto lg:flex-1">
        <img
          src={`${import.meta.env.BASE_URL}lisc-tlo.jpg`}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-10 px-5 py-8 sm:px-12 lg:w-[32rem] lg:flex-none lg:py-12">
        <Brand large />
        <div className="flex w-full max-w-sm flex-col gap-8 self-center lg:my-auto">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl">Zaloguj się</h1>
            <p className="text-ink-muted">
              Stany, rezerwacje i raporty szkółki w jednym miejscu.
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
    </main>
  )
}
