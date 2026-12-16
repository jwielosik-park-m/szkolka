import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pagination } from '@/components/ui/Pagination'
import { QueryContent } from '@/components/ui/QueryContent'
import { ListSkeleton } from '@/components/ui/Skeleton'
import { Table } from '@/components/ui/Table'
import { formatCount } from '@/lib/plural'
import { RESERVATION_SORT_FIELDS } from '@/types/reservation'
import { ReservationCard } from './components/ReservationCard'
import { ReservationFilters } from './components/ReservationFilters'
import { useReservationFilters } from './hooks/useReservationFilters'
import { useReservations } from './hooks/useReservationQueries'
import { RESERVATION_COLUMNS } from './reservationColumns'

export function ReservationsPage() {
  const filters = useReservationFilters()
  const reservations = useReservations(filters.params)

  return (
    <>
      <PageHeader
        title="Rezerwacje"
        description={
          reservations.data &&
          formatCount(reservations.data.total, ['rezerwacja', 'rezerwacje', 'rezerwacji'])
        }
      />
      <ReservationFilters filters={filters} />

      <QueryContent query={reservations} loading={<ListSkeleton />}>
        {({ items, total, page, pageSize }) =>
          total === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Żadna rezerwacja nie pasuje do filtrów"
              description="Poszerz zakres dat albo usuń część filtrów."
              action={<Button onClick={filters.clearFilters}>Wyczyść filtry</Button>}
            />
          ) : (
            <>
              <Table
                caption="Lista rezerwacji"
                columns={RESERVATION_COLUMNS}
                items={items}
                getItemId={({ id }) => id}
                sortFields={RESERVATION_SORT_FIELDS}
                sort={filters.params.sort}
                onSortChange={filters.setSort}
                renderCard={(reservation) => <ReservationCard reservation={reservation} />}
                isStale={reservations.isPlaceholderData}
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
