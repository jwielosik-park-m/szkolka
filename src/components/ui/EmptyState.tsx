import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-card border border-dashed border-line-strong px-6 py-10 sm:px-10">
      <Icon aria-hidden className="size-7 text-leaf-600" strokeWidth={1.75} />
      <div className="flex flex-col gap-1">
        <h2 className="text-lg">{title}</h2>
        {description && <p className="max-w-prose text-ink-muted">{description}</p>}
      </div>
      {action}
    </div>
  )
}
