import { Search } from 'lucide-react'
import { DebouncedInput } from './DebouncedInput'

interface SearchInputProps {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
}

export function SearchInput({ label, placeholder, value, onChange }: SearchInputProps) {
  return (
    <div className="relative w-full">
      <Search
        aria-hidden
        className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink-muted"
      />
      <DebouncedInput
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="pl-10"
      />
    </div>
  )
}
