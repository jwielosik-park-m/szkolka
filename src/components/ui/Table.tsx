import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type VisibilityState,
} from '@tanstack/react-table'
import { useMemo, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import type { Sort } from '@/types/common'
import { MobileSortSelect } from './MobileSortSelect'
import { SortableHeader } from './SortableHeader'

export interface TableColumn<T> {
  /** W kolumnach sortowalnych musi być równe nazwie pola sortowania w API. */
  id: string
  header: string
  cell: (item: T) => ReactNode
  align?: 'right'
  sortable?: boolean
}

interface TableProps<T, Field extends string> {
  /** Opis tabeli dla czytników ekranu. */
  caption: string
  columns: ReadonlyArray<TableColumn<T>>
  items: T[]
  getItemId: (item: T) => string
  /** Wygląd elementu na wąskim ekranie. */
  renderCard: (item: T) => ReactNode
  sortFields?: readonly Field[]
  sort?: Sort<Field>
  onSortChange?: (sort: Sort<Field> | undefined) => void
  columnVisibility?: VisibilityState
  rowClassName?: (item: T) => string | undefined
  /** Przygasza dane z poprzedniego zapytania, gdy nowe są w drodze. */
  isStale?: boolean
}

const NO_FIELDS: readonly never[] = []
const ALL_VISIBLE: VisibilityState = {}

/** Tabela, która poniżej 768 px zamienia się w listę kart. Sortuje i stronicuje API. */
export function Table<T, Field extends string = never>({
  caption,
  columns,
  items,
  getItemId,
  renderCard,
  sortFields = NO_FIELDS,
  sort,
  onSortChange,
  columnVisibility = ALL_VISIBLE,
  rowClassName,
  isStale = false,
}: TableProps<T, Field>) {
  const columnDefs = useMemo(
    () =>
      columns.map(
        ({ id, header, cell, sortable = false }): ColumnDef<T> => ({
          id,
          header,
          accessorFn: (item) => item,
          cell: ({ row }) => cell(row.original),
          enableSorting: sortable,
          sortDescFirst: false,
        }),
      ),
    [columns],
  )
  const sorting = useMemo<SortingState>(
    () => (sort ? [{ id: sort.field, desc: sort.direction === 'desc' }] : []),
    [sort],
  )

  const table = useReactTable({
    data: items,
    columns: columnDefs,
    getRowId: getItemId,
    getCoreRowModel: getCoreRowModel(),
    manualSorting: true,
    manualPagination: true,
    // Kolejne kliknięcia przełączają rosnąco/malejąco. Stan „bez sortowania” blokowałby
    // listy, które mają sortowanie domyślne.
    enableSortingRemoval: false,
    state: { sorting, columnVisibility },
    onSortingChange: (updater) => {
      const [next] = typeof updater === 'function' ? updater(sorting) : updater
      const field = sortFields.find((candidate) => candidate === next?.id)
      onSortChange?.(
        next && field !== undefined
          ? { field, direction: next.desc ? 'desc' : 'asc' }
          : undefined,
      )
    },
  })

  const rightAligned = new Set(
    columns.filter(({ align }) => align === 'right').map(({ id }) => id),
  )

  return (
    <div aria-busy={isStale} className={cn('transition-opacity', isStale && 'opacity-60')}>
      {onSortChange && (
        <MobileSortSelect
          columns={columns}
          sortFields={sortFields}
          sort={sort}
          onSortChange={onSortChange}
        />
      )}
      <ul aria-label={caption} className="flex flex-col gap-2 md:hidden">
        {items.map((item) => (
          <li
            key={getItemId(item)}
            className={cn(
              'relative rounded-card border border-line p-4',
              rowClassName?.(item) ?? 'bg-surface',
            )}
          >
            {renderCard(item)}
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-card border border-line bg-surface md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-sunken">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(({ id, column, getContext }) => (
                  <SortableHeader
                    key={id}
                    alignRight={rightAligned.has(column.id)}
                    direction={column.getIsSorted()}
                    onToggle={column.getCanSort() ? () => column.toggleSorting() : undefined}
                  >
                    {flexRender(column.columnDef.header, getContext())}
                  </SortableHeader>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className={cn('border-t border-line', rowClassName?.(row.original))}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={cn(
                      'px-3 py-2.5 align-middle',
                      rightAligned.has(cell.column.id) && 'whitespace-nowrap text-right tabular-nums',
                    )}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
