import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { FilterSelect } from './FilterSelect'

const OPTIONS = [
  { value: 'k-01', label: 'Centrum Ogrodnicze Pod Lipami' },
  { value: 'k-15', label: 'Krystyna Zalewska' },
  { value: 'k-17', label: 'Agnieszka i Paweł Górscy' },
]

function Harness() {
  const [value, setValue] = useState<string | undefined>()
  return (
    <>
      <FilterSelect
        searchable
        label="Klient"
        emptyLabel="Wszyscy"
        options={OPTIONS}
        value={value}
        onChange={setValue}
      />
      <output aria-label="wybór">{value ?? 'nic'}</output>
    </>
  )
}

const getValue = () => screen.getByLabelText('wybór').textContent
const getOptions = () => screen.queryAllByRole('option').map((option) => option.textContent)

describe('lista z wyszukiwaniem', () => {
  it('pokazuje wszystkie opcje po kliknięciu', async () => {
    render(<Harness />)
    await userEvent.click(screen.getByRole('combobox', { name: 'Klient' }))
    expect(getOptions()).toEqual(['Wszyscy', ...OPTIONS.map(({ label }) => label)])
  })

  it('zawęża opcje po wpisaniu, także bez polskich znaków', async () => {
    render(<Harness />)
    await userEvent.type(screen.getByRole('combobox', { name: 'Klient' }), 'gorscy')
    expect(getOptions()).toEqual(['Agnieszka i Paweł Górscy'])
  })

  it('wybiera opcję kliknięciem', async () => {
    render(<Harness />)
    await userEvent.type(screen.getByRole('combobox', { name: 'Klient' }), 'zal')
    await userEvent.click(screen.getByRole('option', { name: 'Krystyna Zalewska' }))
    expect(getValue()).toBe('k-15')
    expect(screen.getByRole('combobox', { name: 'Klient' })).toHaveValue('Krystyna Zalewska')
    expect(screen.queryByRole('option')).not.toBeInTheDocument()
  })

  it('wybiera opcję klawiaturą', async () => {
    render(<Harness />)
    const input = screen.getByRole('combobox', { name: 'Klient' })
    await userEvent.type(input, 'o')
    await userEvent.keyboard('{ArrowDown}{Enter}')
    expect(getValue()).toBe('k-17')
  })

  it('Escape zamyka listę i przywraca poprzedni wybór', async () => {
    render(<Harness />)
    const input = screen.getByRole('combobox', { name: 'Klient' })
    await userEvent.type(input, 'xyz')
    expect(screen.getByText('Brak wyników')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(input).toHaveValue('Wszyscy')
    expect(getValue()).toBe('nic')
  })

  it('pozycja „Wszyscy” czyści filtr', async () => {
    render(<Harness />)
    const input = screen.getByRole('combobox', { name: 'Klient' })
    await userEvent.type(input, 'zal')
    await userEvent.click(screen.getByRole('option', { name: 'Krystyna Zalewska' }))
    await userEvent.click(input)
    await userEvent.click(screen.getByRole('option', { name: 'Wszyscy' }))
    expect(getValue()).toBe('nic')
  })
})
