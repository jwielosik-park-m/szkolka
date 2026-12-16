import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface CardProps {
  title: string
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function Card({ title, action, children, className }: CardProps) {
  const titleId = useId()
  return (
    <section
      aria-labelledby={titleId}
      className={cn('min-w-0 rounded-card border border-line bg-surface p-4 sm:p-5', className)}
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={titleId} className="text-lg">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}
