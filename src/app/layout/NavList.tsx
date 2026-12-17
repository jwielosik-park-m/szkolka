import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'
import { NAVIGATION, type NavigationItem } from './navigation'

interface NavListProps {
  collapsed?: boolean
  onNavigate?: () => void
}

export function NavList({ collapsed = false, onNavigate }: NavListProps) {
  return (
    <nav aria-label="Główne menu">
      <ul className="flex flex-col gap-1">
        {NAVIGATION.map((item) => (
          <li key={item.to}>
            <NavItem item={item} collapsed={collapsed} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </nav>
  )
}

interface NavItemProps {
  item: NavigationItem
  collapsed: boolean
  onNavigate?: () => void
}

function NavItem({ item: { to, label, icon }, collapsed, onNavigate }: NavItemProps) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          'nav-link relative flex h-11 items-center gap-3 rounded-control px-3.5 font-semibold transition-colors',
          isActive ? 'text-white' : 'text-ink-muted',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && <ActiveTag withHole={!collapsed} />}
          {/* Ikony mają własne zielone kolory, więc na zielonym tle aktywnej pozycji leżą na jasnej podkładce. */}
          <img
            src={`${import.meta.env.BASE_URL}${icon}.svg`}
            alt=""
            className={cn(
              'relative size-8 shrink-0 rounded-control p-1',
              isActive && 'bg-surface',
            )}
          />
          <span className={collapsed ? 'sr-only' : 'relative'}>{label}</span>
        </>
      )}
    </NavLink>
  )
}

/** Tło aktywnej pozycji w kształcie etykiety szkółkarskiej z dziurką na drut. */
function ActiveTag({ withHole }: { withHole: boolean }) {
  return (
    <span aria-hidden className="nav-tag clip-tag absolute inset-0 rounded-l-control">
      {withHole && (
        <span className="absolute right-3 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-canvas" />
      )}
    </span>
  )
}
