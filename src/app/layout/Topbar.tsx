import { format } from 'date-fns'
import { pl } from 'date-fns/locale'
import { LogOut, Menu } from 'lucide-react'
import { Brand } from '@/components/Brand'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/features/auth/useAuth'

interface TopbarProps {
  onOpenMenu: () => void
}

export function Topbar({ onOpenMenu }: TopbarProps) {
  const { session, logout } = useAuth()
  const now = new Date()

  return (
    <div
      role="banner"
      className="sticky top-0 z-20 flex h-topbar items-center gap-2 border-b border-line bg-canvas px-3 sm:px-6"
    >
      <div className="flex items-center gap-1 lg:hidden">
        <Button variant="ghost" size="icon" aria-label="Otwórz menu" onClick={onOpenMenu}>
          <Menu aria-hidden className="size-5" />
        </Button>
        <Brand />
      </div>

      <time dateTime={format(now, 'yyyy-MM-dd')} className="hidden text-sm text-ink-muted lg:block">
        {format(now, 'EEEE, d MMMM yyyy', { locale: pl })}
      </time>

      <div className="ml-auto flex min-w-0 items-center gap-3">
        <span title={session?.email} className="hidden truncate text-sm font-semibold sm:block">
          {session?.displayName}
        </span>
        <Button variant="secondary" size="sm" onClick={logout}>
          <LogOut aria-hidden className="size-4" />
          Wyloguj
        </Button>
      </div>
    </div>
  )
}
