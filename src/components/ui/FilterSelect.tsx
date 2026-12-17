import { Combobox } from './Combobox'
import { Field } from './Field'
import { Select, type SelectOption } from './Select'

interface FilterSelectProps<T extends string> {
  label: string
  value: T | undefined
  options: ReadonlyArray<SelectOption<T>>
  emptyLabel: string
  onChange: (value: T | undefined) => void
  /** Pole z wyszukiwaniem. Dla dłuższych list, w których trudno znaleźć pozycję na oko. */
  searchable?: boolean
}

/** Lista rozwijana w filtrach. Pusta opcja oznacza brak filtra. */
export function FilterSelect<T extends string>({
  label,
  value,
  options,
  emptyLabel,
  onChange,
  searchable = false,
}: FilterSelectProps<T>) {
  return (
    <Field label={label}>
      {(control) =>
        searchable ? (
          <Combobox
            {...control}
            options={options}
            value={value}
            emptyLabel={emptyLabel}
            onChange={onChange}
          />
        ) : (
          <Select
            {...control}
            value={value ?? ''}
            options={options}
            emptyLabel={emptyLabel}
            onChange={(event) =>
              onChange(options.find((option) => option.value === event.target.value)?.value)
            }
          />
        )
      }
    </Field>
  )
}
