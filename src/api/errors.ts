/** Odpowiednik HTTP 404. */
export class NotFoundError extends Error {
  override name = 'NotFoundError'
}

/** Odpowiednik HTTP 409. Komunikat można pokazać użytkownikowi. */
export class ConflictError extends Error {
  override name = 'ConflictError'
}
