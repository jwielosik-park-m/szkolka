import { formatNumber } from '@/lib/format'

interface StockBarProps {
  available: number
  reserved: number
}

/** Podział stanu: pełna zieleń to sztuki dostępne, jasna to zarezerwowane. */
export function StockBar({ available, reserved }: StockBarProps) {
  const total = available + reserved
  const availableShare = total > 0 ? (available / total) * 100 : 0

  return (
    <span
      role="img"
      aria-label={`Dostępne: ${formatNumber(available)}, zarezerwowane: ${formatNumber(reserved)}`}
      className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-sunken"
    >
      {available > 0 && <span className="bg-leaf-600" style={{ width: `${availableShare}%` }} />}
      {reserved > 0 && <span className="flex-1 bg-leaf-200" />}
    </span>
  )
}
