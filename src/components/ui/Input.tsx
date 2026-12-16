import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded-control border border-line-strong bg-surface px-3 text-base text-ink',
        'placeholder:text-ink-muted aria-[invalid=true]:border-out',
        'disabled:cursor-not-allowed disabled:bg-sunken',
        className,
      )}
      {...props}
    />
  )
}
