import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { loginSchema, type LoginValues } from '../loginSchema'
import { useAuth } from '../useAuth'
import { PasswordInput } from './PasswordInput'

export function LoginForm() {
  const { login } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: false },
  })

  const submit = handleSubmit(async ({ email, password, remember }) => {
    try {
      await login({ email, password }, remember)
    } catch {
      setError('root', { message: 'Nie udało się zalogować. Sprawdź połączenie i spróbuj ponownie.' })
    }
  })

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-5">
      <Field label="E-mail" error={errors.email?.message}>
        {(control) => (
          <Input type="email" autoComplete="username" {...control} {...register('email')} />
        )}
      </Field>

      <Field label="Hasło" error={errors.password?.message}>
        {(control) => (
          <PasswordInput autoComplete="current-password" {...control} {...register('password')} />
        )}
      </Field>

      <Checkbox label="Zapamiętaj mnie" {...register('remember')} />

      {errors.root?.message && (
        <p role="alert" className="rounded-control bg-out-soft px-3 py-2 text-sm text-out-ink">
          {errors.root.message}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logowanie…' : 'Zaloguj się'}
      </Button>
    </form>
  )
}
