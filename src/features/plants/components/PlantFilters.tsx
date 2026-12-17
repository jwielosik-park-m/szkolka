import { Checkbox } from '@/components/ui/Checkbox'
import { DebouncedInput } from '@/components/ui/DebouncedInput'
import { Field } from '@/components/ui/Field'
import { FilterPanel } from '@/components/ui/FilterPanel'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { SearchInput } from '@/components/ui/SearchInput'
import { toOptions } from '@/components/ui/selectOptions'
import { useLocations } from '@/features/stock/useLocations'
import { CONTAINER_LABELS, PLANT_GROUP_LABELS, PLANT_STATUS_LABELS } from '@/lib/labels'
import { CONTAINERS, PLANT_GROUPS, PLANT_STATUSES } from '@/types/plant'
import type { PlantFiltersState } from '../hooks/usePlantFilters'

const GROUP_OPTIONS = toOptions(PLANT_GROUPS, PLANT_GROUP_LABELS)
const CONTAINER_OPTIONS = toOptions(CONTAINERS, CONTAINER_LABELS)
const STATUS_OPTIONS = toOptions(PLANT_STATUSES, PLANT_STATUS_LABELS)

export function PlantFilters({ filters }: { filters: PlantFiltersState }) {
  const { params, activeCount, setFilter, clearFilters } = filters
  const locations = useLocations()
  const locationOptions = (locations.data ?? []).map(({ id, name }) => ({ value: id, label: name }))

  return (
    <FilterPanel
      activeCount={activeCount}
      onClear={clearFilters}
      search={
        <SearchInput
          label="Szukaj roślin"
          placeholder="Nazwa, EAN lub SKU"
          value={params.search ?? ''}
          onChange={(value) => setFilter('search', value)}
        />
      }
    >
      <FilterSelect
        label="Grupa"
        emptyLabel="Wszystkie"
        options={GROUP_OPTIONS}
        value={params.group}
        onChange={(value) => setFilter('group', value)}
      />
      <FilterSelect
        label="Pojemnik"
        emptyLabel="Wszystkie"
        options={CONTAINER_OPTIONS}
        value={params.container}
        onChange={(value) => setFilter('container', value)}
      />
      <FilterSelect
        label="Status"
        emptyLabel="Wszystkie"
        options={STATUS_OPTIONS}
        value={params.status}
        onChange={(value) => setFilter('status', value)}
      />
      <FilterSelect
        label="Lokalizacja"
        searchable
        emptyLabel="Wszystkie"
        options={locationOptions}
        value={params.locationId}
        onChange={(value) => setFilter('locationId', value)}
      />
      <PriceRange filters={filters} />
      <Checkbox
        label="Tylko dostępne"
        className="sm:h-11"
        checked={params.onlyAvailable ?? false}
        onChange={(event) => setFilter('onlyAvailable', event.target.checked ? '1' : undefined)}
      />
    </FilterPanel>
  )
}

function PriceRange({ filters: { priceText, setFilter } }: { filters: PlantFiltersState }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <Field label="Netto od">
        {(control) => (
          <DebouncedInput
            {...control}
            inputMode="decimal"
            placeholder="0 zł"
            value={priceText.from}
            onChange={(value) => setFilter('priceFrom', value)}
          />
        )}
      </Field>
      <Field label="Netto do">
        {(control) => (
          <DebouncedInput
            {...control}
            inputMode="decimal"
            placeholder="500 zł"
            value={priceText.to}
            onChange={(value) => setFilter('priceTo', value)}
          />
        )}
      </Field>
    </div>
  )
}
