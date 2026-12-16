export const CUSTOMER_TYPES = [
  'centrum-ogrodnicze',
  'firma-zieleniarska',
  'samorzad',
  'deweloper',
  'osoba-prywatna',
] as const
export type CustomerType = (typeof CUSTOMER_TYPES)[number]

export interface Customer {
  id: string
  name: string
  type: CustomerType
  city: string
  contactPerson: string
  /** Z której ceny netto liczone są rezerwacje. */
  priceList: 'hurt' | 'detal'
}
