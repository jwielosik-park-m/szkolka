import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { ConflictError } from '@/api/errors'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { toOptions } from '@/components/ui/selectOptions'
import { USER_ROLE_LABELS } from '@/lib/labels'
import { USER_ROLES, type User, type UserInput } from '@/types/user'
import { useSaveUser } from '../hooks/useUserQueries'
import { userSchema } from '../userSchema'

const ROLE_OPTIONS = toOptions(USER_ROLES, USER_ROLE_LABELS)

const NEW_USER: UserInput = {
  firstName: '',
  lastName: '',
  email: '',
  role: 'handlowiec',
  isActive: true,
}

interface UserFormProps {
  /** null oznacza dodawanie nowego użytkownika. */
  user: User | null
  onSaved: (user: User) => void
  onCancel: () => void
}

export function UserForm({ user, onSaved, onCancel }: UserFormProps) {
  const saveUser = useSaveUser(user)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UserInput>({
    resolver: zodResolver(userSchema),
    defaultValues: user ?? NEW_USER,
  })

  const submit = handleSubmit(async (input) => {
    try {
      onSaved(await saveUser.mutateAsync(input))
    } catch (error) {
      if (error instanceof ConflictError) {
        setError('email', { message: error.message }, { shouldFocus: true })
      } else {
        setError('root', { message: 'Nie udało się zapisać. Spróbuj ponownie.' })
      }
    }
  })

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Imię" error={errors.firstName?.message}>
          {(control) => <Input {...control} {...register('firstName')} />}
        </Field>
        <Field label="Nazwisko" error={errors.lastName?.message}>
          {(control) => <Input {...control} {...register('lastName')} />}
        </Field>
      </div>
      <Field label="E-mail" error={errors.email?.message}>
        {(control) => <Input type="email" {...control} {...register('email')} />}
      </Field>
      <Field label="Rola" error={errors.role?.message}>
        {(control) => <Select options={ROLE_OPTIONS} {...control} {...register('role')} />}
      </Field>
      <Checkbox label="Konto aktywne" {...register('isActive')} />

      {errors.root?.message && (
        <p role="alert" className="rounded-control bg-out-soft px-3 py-2 text-sm text-out-ink">
          {errors.root.message}
        </p>
      )}

      <div className="mt-2 flex flex-wrap justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Anuluj
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Zapisywanie…' : user ? 'Zapisz zmiany' : 'Dodaj użytkownika'}
        </Button>
      </div>
    </form>
  )
}
