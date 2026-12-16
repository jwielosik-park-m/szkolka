import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

export type BadgeTone = 'ok' | 'low' | 'out' | 'info' | 'neutral'

const TONES: Record<BadgeTone, string> = {
  ok: 'bg-leaf-100 text-leaf-900',
  low: 'bg-low-soft text-low-ink',
  out: 'bg-out-soft text-out-ink',
  info: 'bg-info-soft text-info-ink',
  neutral: 'bg-sunken text-ink-muted',
}

interface BadgeProps {
  tone: BadgeTone
  icon?: LucideIcon
  children: string
}

export function Badge({ tone, icon: Icon, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded px-2 py-0.5 text-xs font-semibold',
        TONES[tone],
      )}
    >
      {Icon && <Icon aria-hidden className="size-3.5" />}
      {children}
    </span>
  )
}
