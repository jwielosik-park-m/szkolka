import { SearchX } from 'lucide-react'
import { useParams } from 'react-router'
import { ReservationStatusBadge } from '@/components/StatusBadge'
import { BackLink } from '@/components/ui/BackLink'
import { Card } from '@/components/ui/Card'
import { DescriptionList } from '@/components/ui/DescriptionList'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import { QueryContent } from '@/components/ui/QueryContent'
import { DetailsSkeleton } from '@/components/ui/Skeleton'
import { formatDate } from '@/lib/format'
import type { Reservation } from '@/types/reservation'
import { PickupDate } from './components/PickupDate'
import { ReservationItems } from './components/ReservationItems'
import { useReservation } from './hooks/useReservationQueries'

export function ReservationDetailsPage() {
  const { id = '' } = useParams()
  const reservation = useReservation(id)

  return (
    <>
      <BackLink to="/rezerwacje">Wszystkie rezerwacje</BackLink>
      <QueryContent
        query={reservation}
        loading={<DetailsSkeleton />}
        notFound={
          <EmptyState
            icon={SearchX}
            title="Nie ma takiej rezerwacji"
            description="Sprawdź numer albo poszukaj jej na liście rezerwacji."
          />
        }
      >
        {(data) => <ReservationDetails reservation={data} />}
      </QueryContent>
    </>
  )
}

function ReservationDetails({ reservation }: { reservation: Reservation }) {
  const { number, customer, salesperson, createdAt, pickupDate, status, notes } = reservation

  return (
    <>
      <PageHeader
        title={number}
        description={customer.name}
        actions={<ReservationStatusBadge status={status} />}
      />
      <div className="flex flex-col gap-5">
        <div className="grid gap-5 lg:grid-cols-2">
          <Card title="Przebieg">
            <DescriptionList
              items={[
                { label: 'Utworzona', value: formatDate(createdAt) },
                {
                  label: 'Termin odbioru',
                  value: <PickupDate pickupDate={pickupDate} status={status} />,
                },
                { label: 'Handlowiec', value: salesperson.name },
              ]}
            />
          </Card>
          <Card title="Uwagi">
            <p className={notes ? 'max-w-prose' : 'text-ink-muted'}>{notes ?? 'Brak uwag.'}</p>
          </Card>
        </div>
        <ReservationItems items={reservation.items} value={reservation.value} />
      </div>
    </>
  )
}
