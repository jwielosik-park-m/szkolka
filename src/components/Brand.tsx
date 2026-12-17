import { cn } from '@/lib/cn'

interface BrandProps {
  /** Sam znak, bez napisu. Używany w zwiniętym menu. */
  compact?: boolean
  className?: string
}

const LOGO_URL = `${import.meta.env.BASE_URL}logo_parkM_black-01.png`

export function Brand({ compact = false, className }: BrandProps) {
  // multiply: ewentualne białe tło pliku nie tworzy jasnego prostokąta na kolorowym tle.
  return compact ? (
    // Okno 40×40 px wycina z szerokiego logo sam znak. Wartości zależą od proporcji pliku.
    <span className={cn('block size-10 shrink-0 overflow-hidden', className)}>
      <img
        src={LOGO_URL}
        alt="Park-M"
        className="-ml-2 -mt-[7px] h-[52px] max-w-none mix-blend-multiply"
      />
    </span>
  ) : (
    <img
      src={LOGO_URL}
      alt="Park-M"
      className={cn('h-14 w-auto mix-blend-multiply', className)}
    />
  )
}
