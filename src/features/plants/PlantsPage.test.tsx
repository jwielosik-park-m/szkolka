import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'
import { PlantsPage } from './PlantsPage'

const WAIT = { timeout: 3000 }

function CurrentSearch() {
  return <output aria-label="adres">{decodeURIComponent(useLocation().search)}</output>
}

function renderPage(url = '/rosliny') {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter initialEntries={[url]}>
        <PlantsPage />
        <CurrentSearch />
      </MemoryRouter>
    </QueryClientProvider>,
  )
}

const findTable = () => screen.findByRole('table', { name: 'Lista roślin' }, WAIT)
const currentSearch = () => screen.getByLabelText('adres').textContent

describe('PlantsPage', () => {
  it('pokazuje pierwszą stronę roślin', async () => {
    renderPage()
    const rows = within(await findTable()).getAllByRole('row')
    expect(rows).toHaveLength(21)
  })

  it('odtwarza filtry z adresu', async () => {
    renderPage('/rosliny?q=smaragd&pojemnik=C5')
    const rows = within(await findTable()).getAllByRole('row')
    expect(rows).toHaveLength(2)
    expect(rows[1]).toHaveTextContent('THU-OCC-SMA-C5')
    expect(screen.getByLabelText('Szukaj roślin')).toHaveValue('smaragd')
    expect(screen.getByRole('combobox', { name: 'Pojemnik' })).toHaveValue('C5')
  })

  it('zapisuje wyszukiwanie w adresie i wraca na pierwszą stronę', async () => {
    renderPage('/rosliny?strona=3')
    await findTable()
    await userEvent.type(screen.getByLabelText('Szukaj roślin'), 'lawenda')
    await waitFor(() => expect(currentSearch()).toBe('?q=lawenda'), WAIT)
  })

  it('sortuje po kliknięciu nagłówka', async () => {
    renderPage()
    const table = await findTable()
    await userEvent.click(within(table).getByRole('button', { name: 'Cena netto' }))
    await waitFor(() => expect(currentSearch()).toBe('?sort=priceNet-asc'), WAIT)
  })

  it('przy braku wyników proponuje wyczyszczenie filtrów', async () => {
    renderPage('/rosliny?q=nieistniejaca')
    const message = await screen.findByText('Żadna roślina nie pasuje do filtrów', {}, WAIT)
    expect(message).toBeInTheDocument()
    const [clearButton] = screen.getAllByRole('button', { name: 'Wyczyść filtry' })
    if (clearButton) await userEvent.click(clearButton)
    expect(await findTable()).toBeInTheDocument()
    expect(currentSearch()).toBe('')
  })
})
