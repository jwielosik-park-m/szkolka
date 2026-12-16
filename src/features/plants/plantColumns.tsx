import { PlantName } from '@/components/PlantName'
import { PlantStatusBadge } from '@/components/StatusBadge'
import { stockTextClass } from '@/components/stockStyles'
import type { TableColumn } from '@/components/ui/Table'
import type { CsvColumn } from '@/lib/csv'
import { formatMoney, formatNumber } from '@/lib/format'
import { CONTAINER_LABELS, PLANT_GROUP_LABELS, PLANT_STATUS_LABELS } from '@/lib/labels'
import type { Plant } from '@/types/plant'

export interface PlantColumn extends TableColumn<Plant> {
  hiddenByDefault?: boolean
  /** Kolumny w pliku CSV. Nazwa rośliny rozbija się tam na trzy. */
  csv: Array<CsvColumn<Plant>>
}

export const NAME_COLUMN_ID = 'namePl'

const locationNames = ({ locations }: Plant) =>
  locations.map(({ locationName }) => locationName).join(', ')

export const PLANT_COLUMNS: PlantColumn[] = [
  {
    id: NAME_COLUMN_ID,
    header: 'Nazwa',
    sortable: true,
    cell: (plant) => <PlantName plant={plant} withIcon />,
    csv: [
      { header: 'Nazwa polska', value: ({ namePl }) => namePl },
      { header: 'Nazwa łacińska', value: ({ nameLatin }) => nameLatin },
      { header: 'Odmiana', value: ({ cultivar }) => cultivar },
    ],
  },
  {
    id: 'sku',
    header: 'SKU',
    sortable: true,
    cell: ({ sku }) => <span className="whitespace-nowrap">{sku}</span>,
    csv: [{ header: 'SKU', value: ({ sku }) => sku }],
  },
  {
    id: 'ean',
    header: 'EAN',
    sortable: true,
    hiddenByDefault: true,
    cell: ({ ean }) => <span className="tabular-nums">{ean}</span>,
    csv: [{ header: 'EAN', value: ({ ean }) => ean }],
  },
  {
    id: 'group',
    header: 'Grupa',
    sortable: true,
    cell: ({ group }) => PLANT_GROUP_LABELS[group],
    csv: [{ header: 'Grupa', value: ({ group }) => PLANT_GROUP_LABELS[group] }],
  },
  {
    id: 'container',
    header: 'Pojemnik',
    sortable: true,
    cell: ({ container }) => CONTAINER_LABELS[container],
    csv: [{ header: 'Pojemnik', value: ({ container }) => CONTAINER_LABELS[container] }],
  },
  {
    id: 'size',
    header: 'Wielkość',
    cell: ({ size }) => <span className="whitespace-nowrap">{size}</span>,
    csv: [{ header: 'Wielkość', value: ({ size }) => size }],
  },
  {
    id: 'location',
    header: 'Lokalizacja',
    cell: locationNames,
    csv: [{ header: 'Lokalizacja', value: locationNames }],
  },
  {
    id: 'priceNet',
    header: 'Cena netto',
    align: 'right',
    sortable: true,
    cell: ({ priceNet }) => formatMoney(priceNet),
    csv: [{ header: 'Cena netto', value: ({ priceNet }) => priceNet }],
  },
  {
    id: 'priceGross',
    header: 'Cena brutto',
    align: 'right',
    sortable: true,
    hiddenByDefault: true,
    cell: ({ priceGross }) => formatMoney(priceGross),
    csv: [{ header: 'Cena brutto', value: ({ priceGross }) => priceGross }],
  },
  {
    id: 'priceWholesale',
    header: 'Cena hurtowa',
    align: 'right',
    sortable: true,
    hiddenByDefault: true,
    cell: ({ priceWholesale }) => formatMoney(priceWholesale),
    csv: [{ header: 'Cena hurtowa netto', value: ({ priceWholesale }) => priceWholesale }],
  },
  {
    id: 'available',
    header: 'Dostępne',
    align: 'right',
    sortable: true,
    cell: ({ stock, status }) => (
      <span className={stockTextClass(status)}>{formatNumber(stock.available)}</span>
    ),
    csv: [{ header: 'Stan dostępny', value: ({ stock }) => stock.available }],
  },
  {
    id: 'reserved',
    header: 'Zarezerwowane',
    align: 'right',
    sortable: true,
    hiddenByDefault: true,
    cell: ({ stock }) => formatNumber(stock.reserved),
    csv: [{ header: 'Stan zarezerwowany', value: ({ stock }) => stock.reserved }],
  },
  {
    id: 'total',
    header: 'Stan łączny',
    align: 'right',
    sortable: true,
    hiddenByDefault: true,
    cell: ({ stock }) => formatNumber(stock.total),
    csv: [{ header: 'Stan łączny', value: ({ stock }) => stock.total }],
  },
  {
    id: 'status',
    header: 'Status',
    sortable: true,
    cell: ({ status }) => <PlantStatusBadge status={status} />,
    csv: [{ header: 'Status', value: ({ status }) => PLANT_STATUS_LABELS[status] }],
  },
]
