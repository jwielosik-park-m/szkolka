import { Sprout } from 'lucide-react'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'

/** Tymczasowa treść strony. Plik znika, gdy powstaną wszystkie widoki. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <>
      <PageHeader title={title} />
      <EmptyState
        icon={Sprout}
        title="Ten widok jest jeszcze w budowie"
        description="Nawigacja już działa. Treść pojawi się w kolejnym etapie prac."
      />
    </>
  )
}
