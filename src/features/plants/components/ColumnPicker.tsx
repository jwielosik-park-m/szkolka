import { Columns3 } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import type { ColumnVisibility } from '../hooks/useColumnVisibility'
import { NAME_COLUMN_ID, PLANT_COLUMNS } from '../plantColumns'

interface ColumnPickerProps {
  visibility: ColumnVisibility
  onChange: (id: string, isVisible: boolean) => void
}

export function ColumnPicker({ visibility, onChange }: ColumnPickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!isOpen) return
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [isOpen])

  return (
    <div ref={containerRef} className="relative hidden md:block">
      <Button
        variant="secondary"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Columns3 aria-hidden className="size-4" />
        Kolumny
      </Button>
      <fieldset
        id={panelId}
        hidden={!isOpen}
        className="absolute right-0 top-full z-10 mt-2 w-56 rounded-card border border-line bg-surface p-3 shadow-overlay"
      >
        <legend className="sr-only">Widoczne kolumny</legend>
        {PLANT_COLUMNS.filter(({ id }) => id !== NAME_COLUMN_ID).map(({ id, header }) => (
          <Checkbox
            key={id}
            label={header}
            className="w-full"
            checked={visibility[id] ?? false}
            onChange={(event) => onChange(id, event.target.checked)}
          />
        ))}
      </fieldset>
    </div>
  )
}
