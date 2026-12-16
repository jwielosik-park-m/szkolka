import { Pencil } from 'lucide-react'
import { useMemo } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Table, type TableColumn } from '@/components/ui/Table'
import { formatDateTime } from '@/lib/format'
import { USER_ROLE_LABELS } from '@/lib/labels'
import type { User } from '@/types/user'

interface UsersTableProps {
  users: User[]
  isStale: boolean
  onEdit: (user: User) => void
}

const fullName = ({ firstName, lastName }: User) => `${firstName} ${lastName}`

const lastLogin = ({ lastLoginAt }: User) =>
  lastLoginAt ? formatDateTime(lastLoginAt) : 'Brak logowań'

export function UsersTable({ users, isStale, onEdit }: UsersTableProps) {
  const columns = useMemo<Array<TableColumn<User>>>(
    () => [
      {
        id: 'name',
        header: 'Imię i nazwisko',
        cell: (user) => <span className="font-semibold">{fullName(user)}</span>,
      },
      { id: 'email', header: 'E-mail', cell: ({ email }) => email },
      { id: 'role', header: 'Rola', cell: ({ role }) => USER_ROLE_LABELS[role] },
      {
        id: 'lastLogin',
        header: 'Ostatnie logowanie',
        cell: (user) => <span className="tabular-nums">{lastLogin(user)}</span>,
      },
      { id: 'status', header: 'Status', cell: (user) => <ActivityBadge user={user} /> },
      {
        id: 'actions',
        header: 'Działania',
        align: 'right',
        cell: (user) => <EditButton user={user} onEdit={onEdit} />,
      },
    ],
    [onEdit],
  )

  return (
    <Table
      caption="Lista użytkowników"
      columns={columns}
      items={users}
      getItemId={({ id }) => id}
      isStale={isStale}
      renderCard={(user) => (
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col">
              <span className="font-semibold">{fullName(user)}</span>
              <span className="break-all text-sm text-ink-muted">{user.email}</span>
              <span className="text-sm">{USER_ROLE_LABELS[user.role]}</span>
            </div>
            <ActivityBadge user={user} />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line pt-3 text-sm">
            <span className="tabular-nums text-ink-muted">{lastLogin(user)}</span>
            <EditButton user={user} onEdit={onEdit} />
          </div>
        </div>
      )}
    />
  )
}

function ActivityBadge({ user }: { user: User }) {
  return user.isActive ? (
    <Badge tone="ok">Aktywny</Badge>
  ) : (
    <Badge tone="neutral">Nieaktywny</Badge>
  )
}

function EditButton({ user, onEdit }: { user: User; onEdit: (user: User) => void }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={`Edytuj: ${fullName(user)}`}
      onClick={() => onEdit(user)}
    >
      <Pencil aria-hidden className="size-4" />
      Edytuj
    </Button>
  )
}
