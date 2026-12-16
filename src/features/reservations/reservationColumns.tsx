import { Link } from 'react-router'
import { ReservationStatusBadge } from '@/components/StatusBadge'
import type { TableColumn } from '@/components/ui/Table'
import { formatDate, formatMoney } from '@/lib/format'
import type { Reservation } from '@/types/reservation'
import { PickupDate } from './components/PickupDate'

export const RESERVATION_COLUMNS: Array<TableColumn<Reservation>> = [
  {
    id: 'number',
    header: 'Numer',
    sortable: true,
    cell: ({ id, number }) => (
      <Link
        to={`/rezerwacje/${id}`}
        className="whitespace-nowrap rounded-sm font-semibold hover:text-leaf-700 hover:underline"
      >
        {number}
      </Link>
    ),
  },
  { id: 'customer', header: 'Klient', sortable: true, cell: ({ customer }) => customer.name },
  {
    id: 'createdAt',
    header: 'Utworzona',
    sortable: true,
    cell: ({ createdAt }) => <span className="tabular-nums">{formatDate(createdAt)}</span>,
  },
  {
    id: 'pickupDate',
    header: 'Odbiór',
    sortable: true,
    cell: ({ pickupDate, status }) => <PickupDate pickupDate={pickupDate} status={status} />,
  },
  {
    id: 'salesperson',
    header: 'Handlowiec',
    sortable: true,
    cell: ({ salesperson }) => salesperson.name,
  },
  {
    id: 'value',
    header: 'Wartość netto',
    align: 'right',
    sortable: true,
    cell: ({ value }) => formatMoney(value),
  },
  {
    id: 'status',
    header: 'Status',
    sortable: true,
    cell: ({ status }) => <ReservationStatusBadge status={status} />,
  },
]
