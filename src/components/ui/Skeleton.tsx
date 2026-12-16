import { cn } from '@/lib/cn'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn('rounded-control bg-sunken motion-safe:animate-pulse', className)}
    />
  )
}

/** Zastępuje listę podczas pierwszego ładowania. */
export function ListSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Ładowanie danych" className="flex flex-col gap-2">
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className="h-24 md:h-14" />
      ))}
    </div>
  )
}

/** Zastępuje stronę szczegółów podczas ładowania. */
export function DetailsSkeleton() {
  return (
    <div role="status" aria-label="Ładowanie danych" className="flex flex-col gap-5">
      <Skeleton className="h-40" />
      <div className="grid gap-5 lg:grid-cols-2">
        <Skeleton className="h-56" />
        <Skeleton className="h-56" />
      </div>
    </div>
  )
}
