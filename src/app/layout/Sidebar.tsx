import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Link } from 'react-router'
import { Brand } from '@/components/Brand'
import { cn } from '@/lib/cn'
import { NavList } from './NavList'
import { useSidebarCollapsed } from './useSidebarCollapsed'

export function Sidebar() {
  const [collapsed, toggle] = useSidebarCollapsed()
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose
  const toggleLabel = collapsed ? 'Rozwiń menu' : 'Zwiń menu'

  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-dvh shrink-0 flex-col gap-6 overflow-y-auto border-r border-line px-3 pb-3 lg:flex',
        'motion-safe:transition-[width]',
        collapsed ? 'w-sidebar-collapsed' : 'w-sidebar',
      )}
    >
      <Link to="/" className="flex h-topbar shrink-0 items-center rounded-control px-2">
        <Brand compact={collapsed} />
      </Link>
      <NavList collapsed={collapsed} />
      <button
        type="button"
        onClick={toggle}
        aria-expanded={!collapsed}
        title={collapsed ? toggleLabel : undefined}
        className="mt-auto flex h-11 shrink-0 items-center gap-3 rounded-control px-3.5 text-sm text-ink-muted hover:bg-sunken hover:text-ink"
      >
        <ToggleIcon aria-hidden className="size-5 shrink-0" strokeWidth={1.9} />
        <span className={collapsed ? 'sr-only' : 'whitespace-nowrap'}>{toggleLabel}</span>
      </button>
    </aside>
  )
}
