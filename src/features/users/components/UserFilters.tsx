import { FilterPanel } from '@/components/ui/FilterPanel'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { SearchInput } from '@/components/ui/SearchInput'
import { toOptions } from '@/components/ui/selectOptions'
import { USER_ROLE_LABELS } from '@/lib/labels'
import { USER_ROLES } from '@/types/user'
import { ACTIVITY_VALUES, type UserFiltersState } from '../hooks/useUserFilters'

const ROLE_OPTIONS = toOptions(USER_ROLES, USER_ROLE_LABELS)
const ACTIVITY_OPTIONS = toOptions(ACTIVITY_VALUES, {
  aktywni: 'Aktywni',
  nieaktywni: 'Nieaktywni',
})

export function UserFilters({ state }: { state: UserFiltersState }) {
  const { filters, activity, activeCount, setSearch, setRole, setActivity, clearFilters } = state

  return (
    <FilterPanel
      activeCount={activeCount}
      onClear={clearFilters}
      search={
        <SearchInput
          label="Szukaj użytkowników"
          placeholder="Imię, nazwisko lub e-mail"
          value={filters.search ?? ''}
          onChange={setSearch}
        />
      }
    >
      <FilterSelect
        label="Rola"
        emptyLabel="Wszystkie"
        options={ROLE_OPTIONS}
        value={filters.role}
        onChange={setRole}
      />
      <FilterSelect
        label="Status konta"
        emptyLabel="Wszyscy"
        options={ACTIVITY_OPTIONS}
        value={activity}
        onChange={setActivity}
      />
    </FilterPanel>
  )
}
