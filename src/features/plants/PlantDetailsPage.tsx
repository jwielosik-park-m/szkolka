import { SearchX } from 'lucide-react'
import { useParams } from 'react-router'
import { BackLink } from '@/components/ui/BackLink'
import { Card } from '@/components/ui/Card'
import { DescriptionList } from '@/components/ui/DescriptionList'
import { EmptyState } from '@/components/ui/EmptyState'
import { QueryContent } from '@/components/ui/QueryContent'
import { DetailsSkeleton } from '@/components/ui/Skeleton'
import { formatMoney, formatPercent } from '@/lib/format'
import type { Plant } from '@/types/plant'
import { PlantLabel } from './components/PlantLabel'
import { PlantLocationsCard } from './components/PlantLocationsCard'
import { PlantReservationsCard } from './components/PlantReservationsCard'
import { PlantStockCard } from './components/PlantStockCard'
import { usePlant } from './hooks/usePlantQueries'

export function PlantDetailsPage() {
  const { id = '' } = useParams()
  const plant = usePlant(id)

  return (
    <>
      <BackLink to="/rosliny">Wszystkie rośliny</BackLink>
      <QueryContent
        query={plant}
        loading={<DetailsSkeleton />}
        notFound={
          <EmptyState
            icon={SearchX}
            title="Nie ma takiej rośliny"
            description="Mogła zostać usunięta z katalogu. Poszukaj jej na liście roślin."
          />
        }
      >
        {(data) => <PlantDetails plant={data} />}
      </QueryContent>
    </>
  )
}

function PlantDetails({ plant }: { plant: Plant }) {
  return (
    <>
      <PlantLabel plant={plant} />
      <div className="grid gap-5 lg:grid-cols-2">
        <PlantStockCard plant={plant} />
        <Card title="Ceny za sztukę">
          <DescriptionList
            items={[
              { label: 'Netto', value: formatMoney(plant.priceNet) },
              {
                label: `Brutto (VAT ${formatPercent(plant.vatRate)})`,
                value: formatMoney(plant.priceGross),
              },
              { label: 'Hurtowa netto', value: formatMoney(plant.priceWholesale) },
            ]}
          />
        </Card>
        <PlantLocationsCard locations={plant.locations} />
        <Card title="Dane katalogowe">
          <DescriptionList
            items={[
              { label: 'SKU', value: plant.sku },
              { label: 'Forma', value: plant.form },
              { label: 'Wysokość lub obwód', value: plant.size },
              { label: 'Sezon sprzedaży', value: plant.season },
            ]}
          />
        </Card>
        <PlantReservationsCard plantId={plant.id} />
      </div>
    </>
  )
}
