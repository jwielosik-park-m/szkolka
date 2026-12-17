export interface NavigationItem {
  to: string
  label: string
  /** Nazwa pliku z katalogu public, bez rozszerzenia. */
  icon: string
}

export const NAVIGATION: NavigationItem[] = [
  { to: '/', label: 'Pulpit', icon: 'pulpit' },
  { to: '/rosliny', label: 'Rośliny', icon: 'rosliny' },
  { to: '/magazyn', label: 'Magazyn', icon: 'magazyn' },
  { to: '/rezerwacje', label: 'Rezerwacje', icon: 'rezerwacje' },
  { to: '/raporty', label: 'Raporty', icon: 'raporty' },
  { to: '/uzytkownicy', label: 'Użytkownicy', icon: 'uzytkownicy' },
]
