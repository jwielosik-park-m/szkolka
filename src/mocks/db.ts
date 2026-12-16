import { startOfToday } from 'date-fns'
import { createDatabase } from './createDatabase'

/** Baza w pamięci. Zmiany znikają po odświeżeniu strony. */
export const db = createDatabase(startOfToday())
