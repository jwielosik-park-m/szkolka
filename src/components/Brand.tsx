import { cn } from '@/lib/cn'

interface BrandProps {
  /** Sam znak, bez napisu. Używany w zwiniętym menu. */
  compact?: boolean
  /** Większe logo, np. na ekranie logowania. Nie działa w trybie compact. */
  large?: boolean
  className?: string
}

const LOGO_URL = `${import.meta.env.BASE_URL}logo_parkM_black-01.png`

export function Brand({ compact = false, large = false, className }: BrandProps) {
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
      // self-start: w kolumnie flex (ekran logowania) obraz nie rozciąga się na całą szerokość.
      className={cn(
        'w-auto object-contain mix-blend-multiply',
        large ? 'h-24 self-center object-center sm:h-28' : 'h-14 self-start object-left',
        className,
      )}
    />
  )
}
