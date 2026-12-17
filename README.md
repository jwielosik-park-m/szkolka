# Park-M: dashboard szkółki

Wewnętrzna aplikacja dla biura, handlowców i kierownika produkcji: katalog roślin, stany
magazynowe, rezerwacje, raporty i użytkownicy.

Backendu jeszcze nie ma. Dane są przykładowe, a logowanie przyjmuje każdy poprawny adres e-mail
i hasło od 8 znaków. **Nie wystawiaj aplikacji publicznie**, dopóki nie ma prawdziwego logowania.

## Uruchomienie

Potrzebny jest Node.js 20.19 lub nowszy.

```
npm install
npm run dev
```

Aplikacja działa pod adresem, który wypisze Vite, zwykle http://localhost:5173.

| Polecenie | Co robi |
|---|---|
| `npm run dev` | serwer deweloperski |
| `npm run check` | typy, lint, testy i build, czyli komplet przed wysłaniem zmian |
| `npm run test:watch` | testy w trybie ciągłym |
| `npm run build` | wersja produkcyjna w `dist/` |
| `npm run preview` | podgląd wersji produkcyjnej |

Serwer produkcyjny musi odsyłać `index.html` dla każdego adresu, bo trasy obsługuje przeglądarka.

## Wdrożenie na GitHub Pages

Każdy push na `main` uruchamia `.github/workflows/deploy.yml`: sprawdza kod (`npm run check`)
i publikuje stronę pod adresem https://jwielosik-park-m.github.io/szkolka/.

Jednorazowo włącz Pages: **Settings → Pages → Source: GitHub Actions**.

- Ścieżka `/szkolka/` pochodzi ze zmiennej `BASE_PATH` w workflow. Przy innej nazwie repozytorium
  lub własnej domenie zmień ją tam.
- `scripts/spa-fallback.mjs` kopiuje `index.html` do `404.html`, dzięki czemu odświeżenie
  podstrony, np. `/szkolka/rosliny`, działa.
- Strona jest publiczna, a logowanie to atrapa. Dane są przykładowe, więc nic poufnego nie wycieka,
  ale nie wpisuj tam prawdziwych danych.

## Struktura

```
src/
  app/          router, layout (menu, topbar), konfiguracja zapytań
  features/     widoki: auth, dashboard, plants, stock, reservations, reports, users
  components/   elementy wspólne: nazwa rośliny, statusy, kod kreskowy
    ui/         komponenty bazowe: Button, Input, Table, Modal, Card…
    charts/     wykresy
  api/          jedyne miejsce, które zna źródło danych
  mocks/        dane przykładowe
  types/        typy domenowe
  lib/          formatowanie, EAN, CSV, parametry adresu
```

Dane płyną w jedną stronę: komponent → hook z TanStack Query → `src/api/` → mocki.

## Dane przykładowe

- Rośliny i ceny: `src/mocks/plantCatalog.ts`
- Klienci: `src/mocks/customers.ts`
- Użytkownicy: `src/mocks/users.ts`
- Lokalizacje: `src/mocks/locations.ts`

Stany, rezerwacje i dwa lata sprzedaży wylicza generator ze stałym seedem. Daty liczą się od
dzisiaj, więc w ciągu dnia dane są identyczne przy każdym odświeżeniu, a następnego dnia się
przesuwają. Zmiany użytkowników znikają po odświeżeniu strony.

Zasady przyjęte w danych, do potwierdzenia ze szkółką:

- cena hurtowa to 78% ceny netto,
- „niski stan” liczy się od sztuk dostępnych, nie łącznych,
- „w produkcji” oznacza zero sztuk na sprzedaż,
- wartość magazynu liczy się w cenach netto.

Stan błędu na ekranach obejrzysz po wpisaniu w konsoli przeglądarki
`localStorage.setItem('park-m:symuluj-blad', '1')` i odświeżeniu strony. Wyłącza go
`localStorage.removeItem('park-m:symuluj-blad')`.

## Jak podpiąć prawdziwe API

Zmienia się tylko `src/api/`. Komponenty zostają, jeśli funkcje zachowają nazwy, parametry
i zwracane typy.

1. Dodaj adres serwera do `.env.local`: `VITE_API_URL=https://api.example.com`
2. Napisz wspólną funkcję, która wysyła zapytanie i zamienia kody HTTP na błędy z `errors.ts`:

   ```ts
   // src/api/client.ts
   import { ConflictError, NotFoundError } from './errors'

   export async function request<T>(path: string, init?: RequestInit): Promise<T> {
     const response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, init)
     if (response.status === 404) throw new NotFoundError('Nie znaleziono')
     if (response.status === 409) throw new ConflictError(await response.text())
     if (!response.ok) throw new Error(`Błąd serwera: ${response.status}`)
     return (await response.json()) as T
   }
   ```

3. Podmieniaj funkcje po jednej:

   ```ts
   // src/api/plants.ts
   export function getPlant(id: string): Promise<Plant> {
     return request(`/plants/${encodeURIComponent(id)}`)
   }
   ```

4. Filtrowanie, sortowanie i stronicowanie przejmuje serwer. Opisują je pliki `*Query.ts`
   i ich testy. Nazwy pól sortowania są w `src/types/`.
5. Zamień `src/api/auth.ts` na prawdziwe logowanie i dodaj do sesji to, czego wymaga backend.
   Kształt sesji sprawdza `src/features/auth/authStorage.ts`.
6. Na koniec usuń `src/mocks/`, `src/api/delay.ts` i pliki `*Query.ts`.

Role użytkowników są teraz tylko wyświetlane. Uprawnienia musi egzekwować backend.
