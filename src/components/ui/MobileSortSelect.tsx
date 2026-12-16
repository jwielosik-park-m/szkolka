import { parseSort, serializeSort } from '@/lib/urlParams'
import type { Sort } from '@/types/common'
import { Field } from './Field'
import { Select } from './Select'

interface MobileSortSelectProps<F extends string> {
  columns: ReadonlyArray<{ id: string; header: string; sortable?: boolean }>
  sortFields: readonly F[]
  sort: Sort<F> | undefined
  onSortChange: (sort: Sort<F> | undefined) => void
}

/** Karty nie mają nagłówków kolumn, więc na wąskim ekranie sortowanie wybiera się z listy. */
export function MobileSortSelect<F extends string>({
  columns,
  sortFields,
  sort,
  onSortChange,
}: MobileSortSelectProps<F>) {
  const options = columns
    .filter(({ sortable }) => sortable)
    .flatMap(({ id, header }) => [
      { value: `${id}-asc`, label: `${header}, rosnąco` },
      { value: `${id}-desc`, label: `${header}, malejąco` },
    ])

  return (
    <div className="mb-3 md:hidden">
      <Field label="Sortowanie">
        {(control) => (
          <Select
            {...control}
            value={serializeSort(sort) ?? ''}
            options={options}
            emptyLabel="Domyślne"
            onChange={(event) => onSortChange(parseSort(event.target.value, sortFields))}
          />
        )}
      </Field>
    </div>
  )
}
