/** Małe litery bez polskich znaków i apostrofów, żeby „zolty” znalazło „Żółty”. */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/['’‘„”"]/g, '')
    .trim()
}

/** Każde słowo zapytania musi wystąpić w którymś z pól, w dowolnej kolejności. */
export function matchesSearch(query: string, fields: ReadonlyArray<string | null>): boolean {
  const haystack = normalizeText(fields.filter((field) => field !== null).join(' '))
  return normalizeText(query)
    .split(/\s+/)
    .every((word) => haystack.includes(word))
}
