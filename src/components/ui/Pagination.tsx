import { ChevronLeft, ChevronRight } from 'lucide-react'
import { formatNumber } from '@/lib/format'
import { Button } from './Button'

interface PaginationProps {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, pageSize, total, onPageChange }: PaginationProps) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const firstItem = (page - 1) * pageSize + 1
  const lastItem = Math.min(page * pageSize, total)

  return (
    <nav aria-label="Strony listy" className="mt-4 flex items-center justify-between gap-4">
      <p className="text-sm tabular-nums text-ink-muted">
        {formatNumber(firstItem)}–{formatNumber(lastItem)} z {formatNumber(total)}
      </p>
      {pageCount > 1 && (
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            aria-label="Poprzednia strona"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            <ChevronLeft aria-hidden className="size-5" />
          </Button>
          <span aria-current="page" className="px-1 text-sm tabular-nums">
            Strona {page} z {pageCount}
          </span>
          <Button
            variant="secondary"
            size="icon"
            aria-label="Następna strona"
            disabled={page >= pageCount}
            onClick={() => onPageChange(page + 1)}
          >
            <ChevronRight aria-hidden className="size-5" />
          </Button>
        </div>
      )}
    </nav>
  )
}
