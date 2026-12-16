import type { Credentials, Session } from '@/types/auth'
import { delay } from './delay'

/** „jan.kowalski@park-m.pl” → „Jan Kowalski” */
function displayNameFromEmail(email: string): string {
  const [localPart = email] = email.split('@')
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase('pl-PL') + word.slice(1))
    .join(' ')
}

/** Makieta: przyjmuje każde dane i nie sprawdza hasła. */
export async function login({ email }: Credentials): Promise<Session> {
  await delay()
  return { email, displayName: displayNameFromEmail(email) }
}
