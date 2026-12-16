import { useCallback, useState } from 'react'
import { Outlet, ScrollRestoration, useNavigation } from 'react-router'
import { RouteLoadingBar } from '../RouteLoadingBar'
import { MobileDrawer } from './MobileDrawer'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigation = useNavigation()
  const openMenu = useCallback(() => setIsMenuOpen(true), [])
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  return (
    <div className="flex min-h-dvh">
      <a
        href="#tresc"
        className="sr-only z-50 rounded-control bg-leaf-600 px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Przejdź do treści
      </a>
      {navigation.state === 'loading' && <RouteLoadingBar />}

      <Sidebar />
      <MobileDrawer open={isMenuOpen} onClose={closeMenu} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onOpenMenu={openMenu} />
        <main
          id="tresc"
          tabIndex={-1}
          className="mx-auto w-full max-w-page flex-1 px-4 py-6 outline-none sm:px-6 lg:py-8"
        >
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </div>
  )
}
