import { Download, SearchX } from 'lucide-react'
import { stockRowClass } from '@/components/stockStyles'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pagination } from '@/components/ui/Pagination'
import { QueryContent } from '@/components/ui/QueryContent'
import { ListSkeleton } from '@/components/ui/Skeleton'
import { Table } from '@/components/ui/Table'
import { formatCount } from '@/lib/plural'
import { PLANT_SORT_FIELDS } from '@/types/plant'
import { ColumnPicker } from './components/ColumnPicker'
import { PlantCard } from './components/PlantCard'
import { PlantFilters } from './components/PlantFilters'
import { useColumnVisibility } from './hooks/useColumnVisibility'
import { usePlantFilters } from './hooks/usePlantFilters'
import { usePlants } from './hooks/usePlantQueries'
import { usePlantsExport } from './hooks/usePlantsExport'
import { PLANT_COLUMNS } from './plantColumns'

export function PlantsPage() {
  const filters = usePlantFilters()
  const { visibility, setColumnVisible } = useColumnVisibility()
  const plants = usePlants(filters.params)
  const csvExport = usePlantsExport(filters.params, visibility)

  return (
    <>
      <PageHeader
        title="Rośliny"
        description={
          plants.data && formatCount(plants.data.total, ['pozycja', 'pozycje', 'pozycji'])
        }
        actions={
          <>
            <ColumnPicker visibility={visibility} onChange={setColumnVisible} />
            <Button
              variant="secondary"
              disabled={csvExport.isPending || !plants.data?.total}
              onClick={() => csvExport.mutate()}
            >
              <Download aria-hidden className="size-4" />
              {csvExport.isPending ? 'Przygotowywanie…' : 'Pobierz CSV'}
            </Button>
          </>
        }
      />
      {csvExport.isError && (
        <p role="alert" className="mb-4 rounded-control bg-out-soft px-3 py-2 text-sm text-out-ink">
          Nie udało się przygotować pliku CSV. Spróbuj ponownie.
        </p>
      )}

      <PlantFilters filters={filters} />

      <QueryContent query={plants} loading={<ListSkeleton />}>
        {({ items, total, page, pageSize }) =>
          total === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Żadna roślina nie pasuje do filtrów"
              description="Sprawdź pisownię albo usuń część filtrów."
              action={<Button onClick={filters.clearFilters}>Wyczyść filtry</Button>}
            />
          ) : (
            <>
              <Table
                caption="Lista roślin"
                columns={PLANT_COLUMNS}
                items={items}
                getItemId={({ id }) => id}
                sortFields={PLANT_SORT_FIELDS}
                sort={filters.params.sort}
                onSortChange={filters.setSort}
                columnVisibility={visibility}
                rowClassName={({ status }) => stockRowClass(status)}
                renderCard={(plant) => <PlantCard plant={plant} />}
                isStale={plants.isPlaceholderData}
              />
              <Pagination
                page={page}
                pageSize={pageSize}
                total={total}
                onPageChange={filters.setPage}
              />
            </>
          )
        }
      </QueryContent>
    </>
  )
}
