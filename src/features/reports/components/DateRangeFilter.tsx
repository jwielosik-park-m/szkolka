import { DateInput } from '@/components/ui/DateInput'
import { Field } from '@/components/ui/Field'
import { FilterSelect } from '@/components/ui/FilterSelect'
import { toOptions } from '@/components/ui/selectOptions'
import type { DateRange } from '@/types/common'
import { findPreset, getPresetRange, RANGE_PRESET_LABELS, RANGE_PRESETS } from '../dateRanges'

const PRESET_OPTIONS = toOptions(RANGE_PRESETS, RANGE_PRESET_LABELS)

interface DateRangeFilterProps {
  range: DateRange
  today: Date
  onChange: (range: DateRange) => void
}

export function DateRangeFilter({ range, today, onChange }: DateRangeFilterProps) {
  return (
    <section
      aria-label="Zakres dat"
      className="mb-6 grid gap-x-4 gap-y-3 sm:max-w-3xl sm:grid-cols-3"
    >
      <FilterSelect
        label="Okres"
        emptyLabel="Własny zakres"
        options={PRESET_OPTIONS}
        value={findPreset(range, today)}
        onChange={(preset) => {
          if (preset) onChange(getPresetRange(preset, today))
        }}
      />
      <Field label="Od">
        {(control) => (
          <DateInput
            {...control}
            required
            max={range.to}
            value={range.from}
            onChange={(from) => onChange({ ...range, from })}
          />
        )}
      </Field>
      <Field label="Do">
        {(control) => (
          <DateInput
            {...control}
            required
            min={range.from}
            value={range.to}
            onChange={(to) => onChange({ ...range, to })}
          />
        )}
      </Field>
    </section>
  )
}
