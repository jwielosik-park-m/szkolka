import { SearchX, UserPlus } from 'lucide-react'
import { useCallback, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Modal } from '@/components/ui/Modal'
import { PageHeader } from '@/components/ui/PageHeader'
import { QueryContent } from '@/components/ui/QueryContent'
import { ListSkeleton } from '@/components/ui/Skeleton'
import { formatCount } from '@/lib/plural'
import type { User } from '@/types/user'
import { UserFilters } from './components/UserFilters'
import { UserForm } from './components/UserForm'
import { UsersTable } from './components/UsersTable'
import { useUserFilters } from './hooks/useUserFilters'
import { useUsers } from './hooks/useUserQueries'

type Editor = { user: User | null }

export function UsersPage() {
  const filterState = useUserFilters()
  const users = useUsers(filterState.filters)
  const [editor, setEditor] = useState<Editor | null>(null)
  const [savedMessage, setSavedMessage] = useState('')

  const openEditor = useCallback((user: User | null) => {
    setSavedMessage('')
    setEditor({ user })
  }, [])
  const closeEditor = useCallback(() => setEditor(null), [])

  const handleSaved = ({ firstName, lastName }: User) => {
    setSavedMessage(`Zapisano: ${firstName} ${lastName}.`)
    closeEditor()
  }

  return (
    <>
      <PageHeader
        title="Użytkownicy"
        description={
          users.data && formatCount(users.data.length, ['osoba', 'osoby', 'osób'])
        }
        actions={
          <Button onClick={() => openEditor(null)}>
            <UserPlus aria-hidden className="size-4" />
            Dodaj użytkownika
          </Button>
        }
      />
      <p
        role="status"
        className={savedMessage && 'mb-4 rounded-control bg-leaf-100 px-3 py-2 text-sm text-leaf-900'}
      >
        {savedMessage}
      </p>
      <UserFilters state={filterState} />

      <QueryContent query={users} loading={<ListSkeleton />}>
        {(data) =>
          data.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Nikt nie pasuje do filtrów"
              description="Sprawdź pisownię albo usuń część filtrów."
              action={<Button onClick={filterState.clearFilters}>Wyczyść filtry</Button>}
            />
          ) : (
            <UsersTable users={data} isStale={users.isPlaceholderData} onEdit={openEditor} />
          )
        }
      </QueryContent>

      <Modal
        open={editor !== null}
        title={editor?.user ? 'Edytuj użytkownika' : 'Dodaj użytkownika'}
        onClose={closeEditor}
      >
        {editor && <UserForm user={editor.user} onSaved={handleSaved} onCancel={closeEditor} />}
      </Modal>
    </>
  )
}
