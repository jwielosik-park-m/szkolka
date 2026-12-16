/** Łączy klasy Tailwinda, pomijając wartości warunkowe, które nie zaszły. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
