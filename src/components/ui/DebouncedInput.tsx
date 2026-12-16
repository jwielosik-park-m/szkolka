import { useEffect, useRef, useState, type ComponentProps } from 'react'
import { Input } from './Input'

const DEBOUNCE_MS = 300

interface DebouncedInputProps extends Omit<ComponentProps<'input'>, 'value' | 'onChange'> {
  value: string
  onChange: (value: string) => void
}

/** Pole, które zgłasza zmianę dopiero po krótkiej przerwie w pisaniu. */
export function DebouncedInput({ value, onChange, ...props }: DebouncedInputProps) {
  const [text, setText] = useState(value)
  const committedValue = useRef(value)
  const latestOnChange = useRef(onChange)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    latestOnChange.current = onChange
  }, [onChange])

  // Zmiana z zewnątrz, np. „Wyczyść filtry” albo przycisk Wstecz.
  useEffect(() => {
    if (value === committedValue.current) return
    window.clearTimeout(timer.current)
    committedValue.current = value
    setText(value)
  }, [value])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const handleChange = (nextText: string) => {
    setText(nextText)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      committedValue.current = nextText
      latestOnChange.current(nextText)
    }, DEBOUNCE_MS)
  }

  return <Input {...props} value={text} onChange={(event) => handleChange(event.target.value)} />
}
