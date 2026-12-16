import { Field } from './Field'
import { Select, type SelectOption } from './Select'

interface FilterSelectProps<T extends string> {
  label: string
  value: T | undefined
  options: ReadonlyArray<SelectOption<T>>
  emptyLabel: string
  onChange: (value: T | undefined) => void
}

/** Lista rozwijana w filtrach. Pusta opcja oznacza brak filtra. */
export function FilterSelect<T extends string>({
  label,
  value,
  options,
  emptyLabel,
  onChange,
}: FilterSelectProps<T>) {
  return (
    <Field label={label}>
      {(control) => (
        <Select
          {...control}
          value={value ?? ''}
          options={options}
          emptyLabel={emptyLabel}
          onChange={(event) =>
            onChange(options.find((option) => option.value === event.target.value)?.value)
          }
        />
      )}
    </Field>
  )
}
