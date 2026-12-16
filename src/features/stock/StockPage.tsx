import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { SearchX } from 'lucide-react'
import { getStockByLocation } from '@/api/stock'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { EmptyState } from '@/components/ui/EmptyState'
import { FilterPanel } from '@/components/ui/FilterPanel'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { PageHeader } from '@/components/ui/PageHeader'
import { QueryContent } from '@/components/ui/QueryContent'
import { SearchInput } from '@/components/ui/SearchInput'
import { toOptions } from '@/components/ui/selectOptions'
import { ListSkeleton } from '@/components/ui/Skeleton'
import { LOCATION_TYPE_LABELS } from '@/lib/labels'
import { LOCATION_TYPES } from '@/types/stock'
import { LocationSection } from './components/LocationSection'
import { useStockFilters } from './useStockFilters'

const TYPE_OPTIONS = toOptions(LOCATION_TYPES, LOCATION_TYPE_LABELS)

export function StockPage() {
  const { filters, activeCount, setSearch, setType, setOnlyLow, clearFilters } = useStockFilters()
  const stock = useQuery({
    queryKey: ['stock', filters],
    queryFn: () => getStockByLocation(filters),
    placeholderData: keepPreviousData,
  })
  // Po zawężeniu liczą się konkretne rośliny, więc lokalizacje są od razu rozwinięte.
  const isNarrowed = Boolean(filters.search) || Boolean(filters.onlyLow)

  return (
    <>
      <PageHeader
        title="Magazyn"
        description="Co stoi na kwaterach, polach i w tunelach. Ciemna część paska to sztuki dostępne, jasna to zarezerwowane."
      />
      <FilterPanel
        activeCount={activeCount}
        onClear={clearFilters}
        search={
          <SearchInput
            label="Szukaj w magazynie"
            placeholder="Nazwa, EAN lub SKU"
            value={filters.search ?? ''}
            onChange={setSearch}
          />
        }
      >
        <FilterSelect
          label="Typ lokalizacji"
          emptyLabel="Wszystkie"
          options={TYPE_OPTIONS}
          value={filters.type}
          onChange={setType}
        />
        <Checkbox
          label="Tylko niskie stany"
          className="sm:h-11"
          checked={filters.onlyLow ?? false}
          onChange={(event) => setOnlyLow(event.target.checked)}
        />
      </FilterPanel>

      <QueryContent query={stock} loading={<ListSkeleton rows={6} />}>
        {(locations) =>
          locations.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Nic nie pasuje do filtrów"
              description="Sprawdź pisownię albo usuń część filtrów."
              action={<Button onClick={clearFilters}>Wyczyść filtry</Button>}
            />
          ) : (
            <div className="flex flex-col gap-3">
              {locations.map((locationStock) => (
                <LocationSection
                  key={`${locationStock.location.id}-${String(isNarrowed)}`}
                  stock={locationStock}
                  defaultOpen={isNarrowed}
                />
              ))}
            </div>
          )
        }
      </QueryContent>
    </>
  )
}
