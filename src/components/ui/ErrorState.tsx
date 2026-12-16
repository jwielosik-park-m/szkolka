import { CloudOff } from 'lucide-react'
import { Button } from './Button'
import { EmptyState } from './EmptyState'

interface ErrorStateProps {
  onRetry: () => void
  isRetrying: boolean
}

export function ErrorState({ onRetry, isRetrying }: ErrorStateProps) {
  return (
    <div role="alert">
      <EmptyState
        icon={CloudOff}
        title="Nie udało się pobrać danych"
        description="Sprawdź połączenie z siecią i spróbuj ponownie."
        action={
          <Button onClick={onRetry} disabled={isRetrying}>
            {isRetrying ? 'Pobieranie…' : 'Spróbuj ponownie'}
          </Button>
        }
      />
    </div>
  )
}
