const MIN_DELAY_MS = 200
const MAX_DELAY_MS = 500
const ERROR_FLAG = 'park-m:symuluj-blad'

/**
 * Udaje czas odpowiedzi serwera. Znika razem z mockami.
 *
 * Stan błędu obejrzysz po wpisaniu w konsoli: localStorage.setItem('park-m:symuluj-blad', '1')
 */
export async function delay(): Promise<void> {
  const duration = MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS)
  await new Promise((resolve) => setTimeout(resolve, duration))
  if (localStorage.getItem(ERROR_FLAG)) {
    throw new Error('Symulowany błąd serwera')
  }
}
