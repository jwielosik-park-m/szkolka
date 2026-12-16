import { z } from 'zod'

export const MIN_PASSWORD_LENGTH = 8

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Wpisz adres e-mail')
    .pipe(z.email('Wpisz pełny adres, np. jan.kowalski@park-m.pl')),
  password: z
    .string()
    .min(1, 'Wpisz hasło')
    .min(MIN_PASSWORD_LENGTH, `Hasło ma co najmniej ${MIN_PASSWORD_LENGTH} znaków`),
  remember: z.boolean(),
})

export type LoginValues = z.infer<typeof loginSchema>
