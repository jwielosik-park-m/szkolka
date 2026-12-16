import { z } from 'zod'
import { USER_ROLES, type UserInput } from '@/types/user'

export const userSchema = z.object({
  firstName: z.string().trim().min(1, 'Wpisz imię'),
  lastName: z.string().trim().min(1, 'Wpisz nazwisko'),
  email: z
    .string()
    .trim()
    .min(1, 'Wpisz adres e-mail')
    .pipe(z.email('Wpisz pełny adres, np. jan.kowalski@park-m.pl')),
  role: z.enum(USER_ROLES),
  isActive: z.boolean(),
}) satisfies z.ZodType<UserInput>
