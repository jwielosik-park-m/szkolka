import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'
import { AuthProvider } from './AuthProvider'
import { LoginPage } from './LoginPage'
import { loginSchema } from './loginSchema'
import { RequireAuth } from './RequireAuth'
import { useAuth } from './useAuth'

function ProtectedPage() {
  const { session, logout } = useAuth()
  return (
    <>
      <p>Witaj, {session?.displayName}</p>
      <button onClick={logout}>Wyloguj</button>
    </>
  )
}

function renderApp(initialPath = '/rosliny') {
  return render(
    <QueryClientProvider client={new QueryClient()}>
      <AuthProvider>
        <MemoryRouter initialEntries={[initialPath]}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<RequireAuth />}>
              <Route path="/rosliny" element={<ProtectedPage />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    </QueryClientProvider>,
  )
}

async function fillAndSubmit(options: { remember: boolean }) {
  const user = userEvent.setup()
  await user.type(screen.getByLabelText('E-mail'), 'anna.nowak@park-m.pl')
  await user.type(screen.getByLabelText('Hasło'), 'dowolne-haslo')
  if (options.remember) {
    await user.click(screen.getByLabelText('Zapamiętaj mnie'))
  }
  await user.click(screen.getByRole('button', { name: 'Zaloguj się' }))
  await screen.findByText('Witaj, Anna Nowak', undefined, { timeout: 2000 })
  return user
}

describe('loginSchema', () => {
  it('przyjmuje poprawne dane i obcina spacje wokół adresu', () => {
    const result = loginSchema.parse({
      email: ' jan@park-m.pl ',
      password: 'haslo123',
      remember: false,
    })
    expect(result.email).toBe('jan@park-m.pl')
  })

  it.each([
    { email: '', password: 'haslo123' },
    { email: 'jan@', password: 'haslo123' },
    { email: 'jan@park-m.pl', password: 'krotkie' },
  ])('odrzuca $email / $password', (values) => {
    expect(loginSchema.safeParse({ ...values, remember: false }).success).toBe(false)
  })
})

describe('logowanie', () => {
  it('bez sesji pokazuje logowanie zamiast chronionej strony', () => {
    renderApp()
    expect(screen.getByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument()
    expect(screen.queryByText(/Witaj/)).not.toBeInTheDocument()
  })

  it('pokazuje błędy przy pustych polach', async () => {
    renderApp()
    await userEvent.click(screen.getByRole('button', { name: 'Zaloguj się' }))
    expect(await screen.findByText('Wpisz adres e-mail')).toBeInTheDocument()
    expect(screen.getByText('Wpisz hasło')).toBeInTheDocument()
  })

  it('po zalogowaniu wraca na żądaną stronę, a „zapamiętaj mnie” zapisuje sesję na stałe', async () => {
    renderApp()
    await fillAndSubmit({ remember: true })
    expect(localStorage).toHaveLength(1)
    expect(sessionStorage).toHaveLength(0)
  })

  it('bez „zapamiętaj mnie” sesja żyje tylko w karcie, a wylogowanie ją usuwa', async () => {
    renderApp()
    const user = await fillAndSubmit({ remember: false })
    expect(localStorage).toHaveLength(0)
    expect(sessionStorage).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Wyloguj' }))
    expect(await screen.findByRole('heading', { name: 'Zaloguj się' })).toBeInTheDocument()
    expect(sessionStorage).toHaveLength(0)
  })
})
