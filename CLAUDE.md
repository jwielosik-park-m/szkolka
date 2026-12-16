# Park-M: konwencje

Dashboard szkółki roślin. Vite, React 19, TypeScript strict, Tailwind 3, TanStack Query i Table,
Recharts 3, React Hook Form z Zod, date-fns. Opis i podpinanie API: `README.md`.

## Polecenia

- `npm run check`: typy, lint, testy i build. Uruchom po każdej większej zmianie.
- `npm run dev`: serwer deweloperski
- `npx vitest run src/api/plantQuery.test.ts`: jeden plik testów

## Zasady

- **Nowe biblioteki tylko za zgodą właściciela projektu.**
- Kod i nazwy plików po angielsku. Interfejs, komentarze, opisy testów i parametry w adresie po
  polsku.
- Bez `any`. Wartości z zewnątrz (adres, localStorage) sprawdzaj przez Zod lub `lib/urlParams.ts`.
- Strona składa hooki i komponenty. Logika trafia do hooków, obliczenia do czystych funkcji.

## Dane

- Komponenty nie importują `src/mocks/`. Pilnuje tego ESLint. Dane bierz z `src/api/` przez hook
  z TanStack Query.
- Każda funkcja w `src/api/` zwraca Promise i zaczyna od `await delay()`.
- Filtrowanie i sortowanie to czyste funkcje w `src/api/*Query.ts`, zawsze z testami.
- Generator danych musi być deterministyczny: losuj przez `mocks/random.ts`, nigdy `Math.random()`.
- Stany muszą się zgadzać: zarezerwowane = suma otwartych rezerwacji, suma lokalizacji = stan
  łączny. Sprawdza to `createDatabase.test.ts`.

## Interfejs

- Style tylko w Tailwindzie. Kolory, promienie i rozmiary bierz z tokenów w `tailwind.config.ts`.
  `style` dopuszczalne tylko dla wartości liczonych z danych, np. szerokości paska.
- Kwoty, liczby i daty formatuj przez `lib/format.ts`, odmianę rzeczowników przez `lib/plural.ts`,
  nazwy statusów i grup przez `lib/labels.ts`.
- Nazwa łacińska kursywą, odmiana prosto w apostrofach: używaj `LatinName` lub `PlantName`.
- Listy: filtry w adresie (`useUrlParams`), tabela `ui/Table` z obowiązkowym `renderCard` na
  telefon, `QueryContent` dla ładowania i błędu, `EmptyState` dla pustego wyniku.
- `id` kolumny sortowalnej musi być nazwą pola sortowania w API.
- Pola tekstowe filtrów: `DebouncedInput`. Pola dat: `DateInput`.
- Okna: `ui/Modal` na natywnym `<dialog>`.
- Kolory `low`, `out` i `info` są zarezerwowane dla statusów. Nie używaj ich do serii na wykresach.
- Wykresy: jedna oś wartości, `ChartTooltip` i tabela `ChartData` z tymi samymi danymi.
- Ikona bez tekstu wymaga `aria-label` na przycisku, ozdobna ma `aria-hidden`.

## Testy

- Strony renderuj przez `test/renderPage.tsx`, dane buduj przez `test/fixtures.ts`.
- W jsdom działają naraz tabela i karty, bo CSS nie obowiązuje. Szukaj przez `getByRole('table')`.
- Wykresy nie rysują się w testach. Sprawdzaj tabelę z danymi obok.
