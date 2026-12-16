import { TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'

/** Ostatnia linia obrony: błąd renderowania albo nieudane pobranie kodu strony. */
export function RouteErrorPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16">
      <title>Błąd | Park-M</title>
      <EmptyState
        icon={TriangleAlert}
        title="Nie udało się wyświetlić strony"
        description="Odśwież ją. Jeśli błąd wróci, zgłoś go administratorowi i podaj adres z paska przeglądarki."
        action={<Button onClick={() => window.location.reload()}>Odśwież stronę</Button>}
      />
    </main>
  )
}
