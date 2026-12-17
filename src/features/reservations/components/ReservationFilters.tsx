import { DateInput } from '@/components/ui/DateInput'
import { Field } from '@/components/ui/Field'
import { FilterPanel } from '@/components/ui/FilterPanel'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { toOptions } from '@/components/ui/selectOptions'
import { RESERVATION_STATUS_LABELS } from '@/lib/labels'
import { RESERVATION_STATUSES } from '@/types/reservation'
import type { ReservationFiltersState } from '../hooks/useReservationFilters'
import { useCustomers, useSalespeople } from '../hooks/useReservationQueries'

const STATUS_OPTIONS = toOptions(RESERVATION_STATUSES, RESERVATION_STATUS_LABELS)

export function ReservationFilters({ filters }: { filters: ReservationFiltersState }) {
  const { params, activeCount, setFilter, clearFilters } = filters
  const customers = useCustomers()
  const salespeople = useSalespeople()

  return (
    <FilterPanel activeCount={activeCount} onClear={clearFilters}>
      <FilterSelect
        label="Status"
        emptyLabel="Wszystkie"
        options={STATUS_OPTIONS}
        value={params.status}
        onChange={(value) => setFilter('status', value)}
      />
      <FilterSelect
        label="Klient"
        searchable
        emptyLabel="Wszyscy"
        options={(customers.data ?? []).map(({ id, name }) => ({ value: id, label: name }))}
        value={params.customerId}
        onChange={(value) => setFilter('customerId', value)}
      />
      <FilterSelect
        label="Handlowiec"
        searchable
        emptyLabel="Wszyscy"
        options={(salespeople.data ?? []).map(({ id, firstName, lastName }) => ({
          value: id,
          label: `${firstName} ${lastName}`,
        }))}
        value={params.salespersonId}
        onChange={(value) => setFilter('salespersonId', value)}
      />
      <Field label="Odbiór od">
        {(control) => (
          <DateInput
            {...control}
            max={params.pickupTo}
            value={params.pickupFrom ?? ''}
            onChange={(value) => setFilter('pickupFrom', value)}
          />
        )}
      </Field>
      <Field label="Odbiór do">
        {(control) => (
          <DateInput
            {...control}
            min={params.pickupFrom}
            value={params.pickupTo ?? ''}
            onChange={(value) => setFilter('pickupTo', value)}
          />
        )}
      </Field>
    </FilterPanel>
  )
}
