import { SlidersHorizontal } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Button } from './Button'

interface FilterPanelProps {
  /** Pole wyszukiwania, widoczne zawsze. */
  search?: ReactNode
  /** Filtry. Na wąskim ekranie chowają się pod przyciskiem. */
  children: ReactNode
  activeCount: number
  onClear: () => void
}

export function FilterPanel({ search, children, activeCount, onClear }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  return (
    <section aria-label="Filtry" className="mb-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
        {search}
        <Button
          variant="secondary"
          className="lg:hidden"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <SlidersHorizontal aria-hidden className="size-4" />
          {activeCount > 0 ? `Filtry (${activeCount})` : 'Filtry'}
        </Button>
        {activeCount > 0 && (
          <Button variant="ghost" onClick={onClear}>
            Wyczyść filtry
          </Button>
        )}
      </div>
      <div
        id={panelId}
        className={cn(
          'grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid lg:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))] lg:items-end',
          isOpen ? 'grid' : 'hidden',
        )}
      >
        {children}
      </div>
    </section>
  )
}
