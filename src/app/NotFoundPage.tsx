import { MapPinOff } from 'lucide-react'
import { Link } from 'react-router'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="Nie ma takiej strony" />
      <EmptyState
        icon={MapPinOff}
        title="Adres jest błędny albo strona została przeniesiona"
        description="Sprawdź adres w pasku przeglądarki lub wybierz stronę z menu."
        action={
          <Link to="/" className={buttonStyles('primary')}>
            Przejdź do pulpitu
          </Link>
        }
      />
    </>
  )
}
