import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderPage } from '@/test/renderPage'
import { DashboardPage } from './dashboard/DashboardPage'
import { ReportsPage } from './reports/ReportsPage'
import { ReservationsPage } from './reservations/ReservationsPage'
import { StockPage } from './stock/StockPage'
import { UsersPage } from './users/UsersPage'

const WAIT = { timeout: 3000 }

describe('strony z danymi przykładowymi', () => {
  it('pulpit pokazuje liczby, odbiory i niskie stany', async () => {
    renderPage(<DashboardPage />)
    expect(await screen.findByText('Pozycje w katalogu', {}, WAIT)).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Najbliższe odbiory' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Najpilniejsze niskie stany' })).toBeInTheDocument()
  })

  it('raporty pokazują sprzedaż i magazyn', async () => {
    renderPage(<ReportsPage />, '/raporty')
    expect(
      await screen.findByRole('table', { name: /najwyższej wartości sprzedaży/ }, WAIT),
    ).toBeInTheDocument()
    expect(await screen.findByRole('table', { name: 'Rotacja roślin' }, WAIT)).toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Okres' })).toHaveValue('ostatnie-12-miesiecy')
  })

  it('raport bez sprzedaży podpowiada dłuższy okres', async () => {
    renderPage(<ReportsPage />, '/raporty?od=2001-01-01&do=2001-01-31')
    expect(await screen.findByText(/nic nie sprzedano/, {}, WAIT)).toBeInTheDocument()
  })

  it('magazyn pokazuje wszystkie lokalizacje', async () => {
    renderPage(<StockPage />, '/magazyn')
    expect(await screen.findByText('Kwatera A1', {}, WAIT)).toBeInTheDocument()
    expect(screen.getByText('Tunel 4')).toBeInTheDocument()
  })

  it('rezerwacje da się filtrować z adresu', async () => {
    renderPage(<ReservationsPage />, '/rezerwacje?status=anulowana')
    const table = await screen.findByRole('table', { name: 'Lista rezerwacji' }, WAIT)
    expect(table).toHaveTextContent('Anulowana')
    expect(table).not.toHaveTextContent('Potwierdzona')
  })

  it('użytkownicy są na liście', async () => {
    renderPage(<UsersPage />, '/uzytkownicy?q=wilczek')
    const table = await screen.findByRole('table', { name: 'Lista użytkowników' }, WAIT)
    expect(table).toHaveTextContent('Tomasz Wilczek')
    expect(table).not.toHaveTextContent('Anna Nowak')
  })

  it('błąd można ponowić', async () => {
    localStorage.setItem('park-m:symuluj-blad', '1')
    renderPage(<UsersPage />, '/uzytkownicy')
    const retryButton = await screen.findByRole('button', { name: 'Spróbuj ponownie' }, WAIT)

    localStorage.removeItem('park-m:symuluj-blad')
    await userEvent.click(retryButton)
    expect(
      await screen.findByRole('table', { name: 'Lista użytkowników' }, WAIT),
    ).toBeInTheDocument()
  })
})
