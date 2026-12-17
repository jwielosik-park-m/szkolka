import { ChevronDown } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent } from 'react'
import { cn } from '@/lib/cn'
import { matchesSearch } from '@/lib/text'
import type { SelectOption } from './Select'

interface Item<T extends string> {
  value: T | undefined
  label: string
}

interface ComboboxProps<T extends string>
  extends Pick<ComponentProps<'input'>, 'id' | 'aria-invalid' | 'aria-describedby'> {
  options: ReadonlyArray<SelectOption<T>>
  value: T | undefined
  /** Etykieta pozycji „bez filtra” na początku listy. */
  emptyLabel: string
  onChange: (value: T | undefined) => void
}

/** Lista wyboru z wyszukiwaniem: wpisanie fragmentu zawęża opcje. Wzorzec ARIA „combobox”. */
export function Combobox<T extends string>({
  options,
  value,
  emptyLabel,
  onChange,
  ...controlProps
}: ComboboxProps<T>) {
  const listId = useId()
  const listRef = useRef<HTMLUListElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  // null oznacza, że nic nie wpisano i pole pokazuje bieżący wybór.
  const [query, setQuery] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const selected = options.find((option) => option.value === value)
  const allItems: Array<Item<T>> = [{ value: undefined, label: emptyLabel }, ...options]
  const items = query
    ? options.filter(({ label }) => matchesSearch(query, [label]))
    : allItems
  const active = Math.min(activeIndex, items.length - 1)

  useEffect(() => {
    if (isOpen) {
      listRef.current?.children[active]?.scrollIntoView?.({ block: 'nearest' })
    }
  }, [isOpen, active])

  const close = () => {
    setIsOpen(false)
    setQuery(null)
  }

  const open = () => {
    if (isOpen) return
    setActiveIndex(Math.max(0, allItems.findIndex((item) => item.value === value)))
    setIsOpen(true)
  }

  const choose = (item: Item<T>) => {
    onChange(item.value)
    close()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault()
        if (!isOpen) return open()
        const step = event.key === 'ArrowDown' ? 1 : -1
        setActiveIndex(Math.min(Math.max(active + step, 0), items.length - 1))
        return
      }
      case 'Enter': {
        const item = items[active]
        if (isOpen && item) {
          event.preventDefault()
          choose(item)
        }
        return
      }
      case 'Escape':
        if (isOpen) {
          event.preventDefault()
          // Escape zamyka tylko listę, a nie okno, w którym stoi pole.
          event.stopPropagation()
          close()
        }
        return
    }
  }

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
    >
      <input
        {...controlProps}
        role="combobox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={isOpen && items.length > 0 ? `${listId}-${active}` : undefined}
        autoComplete="off"
        className="h-11 w-full cursor-pointer truncate rounded-control border border-line-strong bg-surface pl-3 pr-9 text-base text-ink aria-[invalid=true]:border-out"
        value={query ?? selected?.label ?? emptyLabel}
        onFocus={(event) => event.target.select()}
        onClick={open}
        onChange={(event) => {
          setQuery(event.target.value)
          setActiveIndex(0)
          setIsOpen(true)
        }}
        onKeyDown={handleKeyDown}
      />
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
      />
      <ul
        id={listId}
        ref={listRef}
        role="listbox"
        hidden={!isOpen}
        className={cn(
          'absolute left-0 top-full z-30 mt-1 max-h-64 w-full overflow-y-auto rounded-control',
          'border border-line-strong bg-surface p-1 shadow-overlay',
        )}
      >
        {items.map((item, index) => (
          <li
            key={item.value ?? 'all'}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={item.value === value}
            data-active={index === active}
            // Mysz nie zabiera fokusu polu, więc lista nie zamyka się przed kliknięciem.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(item)}
            className="combo-option cursor-pointer rounded-control px-3 py-2"
          >
            {item.label}
          </li>
        ))}
        {items.length === 0 && <li className="px-3 py-2 text-ink-muted">Brak wyników</li>}
      </ul>
    </div>
  )
}
