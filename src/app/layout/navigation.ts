import {
  ChartColumn,
  ClipboardList,
  LayoutDashboard,
  Trees,
  Users,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'

export interface NavigationItem {
  to: string
  label: string
  icon: LucideIcon
}

export const NAVIGATION: NavigationItem[] = [
  { to: '/', label: 'Pulpit', icon: LayoutDashboard },
  { to: '/rosliny', label: 'Rośliny', icon: Trees },
  { to: '/magazyn', label: 'Magazyn', icon: Warehouse },
  { to: '/rezerwacje', label: 'Rezerwacje', icon: ClipboardList },
  { to: '/raporty', label: 'Raporty', icon: ChartColumn },
  { to: '/uzytkownicy', label: 'Użytkownicy', icon: Users },
]
