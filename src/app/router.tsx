import { createBrowserRouter } from 'react-router'
import { LoginPage } from '@/features/auth/LoginPage'
import { RequireAuth } from '@/features/auth/RequireAuth'
import { AppLayout } from './layout/AppLayout'
import { NotFoundPage } from './NotFoundPage'
import { RouteErrorPage } from './RouteErrorPage'
import { RouteLoadingBar } from './RouteLoadingBar'

// Vite podaje ścieżkę bazową ze slashem na końcu, a router oczekuje jej bez niego.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

/** Strony ładują się leniwie, więc np. biblioteka wykresów nie obciąża startu aplikacji. */
export const router = createBrowserRouter([
  {
    errorElement: <RouteErrorPage />,
    hydrateFallbackElement: <RouteLoadingBar />,
    children: [
      { path: '/login', element: <LoginPage /> },
      {
        element: <RequireAuth />,
        children: [
          {
            element: <AppLayout />,
            children: [
              {
                index: true,
                lazy: async () => ({
                  Component: (await import('@/features/dashboard/DashboardPage')).DashboardPage,
                }),
              },
              {
                path: 'rosliny',
                lazy: async () => ({
                  Component: (await import('@/features/plants/PlantsPage')).PlantsPage,
                }),
              },
              {
                path: 'rosliny/:id',
                lazy: async () => ({
                  Component: (await import('@/features/plants/PlantDetailsPage')).PlantDetailsPage,
                }),
              },
              {
                path: 'magazyn',
                lazy: async () => ({
                  Component: (await import('@/features/stock/StockPage')).StockPage,
                }),
              },
              {
                path: 'rezerwacje',
                lazy: async () => ({
                  Component: (await import('@/features/reservations/ReservationsPage'))
                    .ReservationsPage,
                }),
              },
              {
                path: 'rezerwacje/:id',
                lazy: async () => ({
                  Component: (await import('@/features/reservations/ReservationDetailsPage'))
                    .ReservationDetailsPage,
                }),
              },
              {
                path: 'raporty',
                lazy: async () => ({
                  Component: (await import('@/features/reports/ReportsPage')).ReportsPage,
                }),
              },
              {
                path: 'uzytkownicy',
                lazy: async () => ({
                  Component: (await import('@/features/users/UsersPage')).UsersPage,
                }),
              },
              { path: '*', element: <NotFoundPage /> },
            ],
          },
        ],
      },
    ],
  },
], { basename })
