import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Brand } from '@/components/Brand'
import { Button } from '@/components/ui/Button'
import { NavList } from './NavList'

interface MobileDrawerProps {
  open: boolean
  onClose: () => void
}

/** Menu na wąskich ekranach. Natywny <dialog> pilnuje fokusu i klawisza Escape. */
export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-label="Menu"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-canvas p-0 text-ink shadow-overlay backdrop:bg-leaf-900/50"
    >
      <div className="flex min-h-full flex-col gap-4 px-3 pb-4">
        <div className="flex h-topbar items-center justify-between pl-2">
          <Brand />
          <Button variant="ghost" size="icon" aria-label="Zamknij menu" onClick={onClose}>
            <X aria-hidden className="size-5" />
          </Button>
        </div>
        <NavList onNavigate={onClose} />
      </div>
    </dialog>
  )
}
