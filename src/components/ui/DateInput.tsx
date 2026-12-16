import { useEffect, useState, type ComponentProps } from 'react'
import { Input } from './Input'

/** Przy wpisywaniu roku „2026” przeglądarka zgłasza po drodze lata 0002, 0020 i 0202. */
const EARLIEST_DATE = '2000-01-01'

interface DateInputProps extends Omit<ComponentProps<'input'>, 'type' | 'value' | 'onChange'> {
  /** Data w formacie yyyy-MM-dd albo pusty tekst. */
  value: string
  onChange: (value: string) => void
}

/** Pole daty, które zgłasza tylko kompletne daty. Z `required` nie zgłasza też pustej. */
export function DateInput({ value, onChange, required = false, ...props }: DateInputProps) {
  const [draft, setDraft] = useState<string | null>(null)

  useEffect(() => setDraft(null), [value])

  const handleChange = (next: string) => {
    setDraft(next)
    const isComplete = next === '' ? !required : next >= EARLIEST_DATE
    if (isComplete) onChange(next)
  }

  return (
    <Input
      {...props}
      type="date"
      required={required}
      value={draft ?? value}
      onChange={(event) => handleChange(event.target.value)}
      onBlur={() => setDraft(null)}
    />
  )
}
