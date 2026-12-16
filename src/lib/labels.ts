import type { CustomerType } from '@/types/customer'
import type { Container, PlantGroup, PlantStatus } from '@/types/plant'
import type { ReservationStatus } from '@/types/reservation'
import type { LocationType } from '@/types/stock'
import type { UserRole } from '@/types/user'

export const PLANT_GROUP_LABELS: Record<PlantGroup, string> = {
  'drzewa-lisciaste': 'Drzewa liściaste',
  iglaste: 'Iglaste',
  'krzewy-lisciaste': 'Krzewy liściaste',
  byliny: 'Byliny',
  pnacza: 'Pnącza',
  trawy: 'Trawy',
}

export const CONTAINER_LABELS: Record<Container, string> = {
  P9: 'P9',
  C2: 'C2',
  C3: 'C3',
  C5: 'C5',
  C10: 'C10',
  C25: 'C25',
  balot: 'Balot',
  'goly-korzen': 'Goły korzeń',
}

export const PLANT_STATUS_LABELS: Record<PlantStatus, string> = {
  dostepna: 'Dostępna',
  'niski-stan': 'Niski stan',
  brak: 'Brak',
  'w-produkcji': 'W produkcji',
}

export const RESERVATION_STATUS_LABELS: Record<ReservationStatus, string> = {
  nowa: 'Nowa',
  potwierdzona: 'Potwierdzona',
  'w-kompletacji': 'W kompletacji',
  wydana: 'Wydana',
  anulowana: 'Anulowana',
}

export const LOCATION_TYPE_LABELS: Record<LocationType, string> = {
  kwatera: 'Kwatera',
  pole: 'Pole',
  tunel: 'Tunel',
}

export const CUSTOMER_TYPE_LABELS: Record<CustomerType, string> = {
  'centrum-ogrodnicze': 'Centrum ogrodnicze',
  'firma-zieleniarska': 'Firma zieleniarska',
  samorzad: 'Samorząd',
  deweloper: 'Deweloper',
  'osoba-prywatna': 'Osoba prywatna',
}

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  administrator: 'Administrator',
  kierownik: 'Kierownik',
  handlowiec: 'Handlowiec',
  magazynier: 'Magazynier',
}
