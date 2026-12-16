import { CircleOff, TriangleAlert } from 'lucide-react'
import { Badge, type BadgeTone } from '@/components/ui/Badge'
import { PLANT_STATUS_LABELS, RESERVATION_STATUS_LABELS } from '@/lib/labels'
import type { PlantStatus } from '@/types/plant'
import type { ReservationStatus } from '@/types/reservation'

const PLANT_TONES: Record<PlantStatus, BadgeTone> = {
  dostepna: 'ok',
  'niski-stan': 'low',
  brak: 'out',
  'w-produkcji': 'info',
}

// Ikonę mają tylko statusy wymagające reakcji, żeby wyróżniały się nie samym kolorem.
const PLANT_ICONS = { 'niski-stan': TriangleAlert, brak: CircleOff }

const RESERVATION_TONES: Record<ReservationStatus, BadgeTone> = {
  nowa: 'info',
  potwierdzona: 'ok',
  'w-kompletacji': 'low',
  wydana: 'neutral',
  anulowana: 'out',
}

export function PlantStatusBadge({ status }: { status: PlantStatus }) {
  const icon = status === 'niski-stan' || status === 'brak' ? PLANT_ICONS[status] : undefined
  return (
    <Badge tone={PLANT_TONES[status]} icon={icon}>
      {PLANT_STATUS_LABELS[status]}
    </Badge>
  )
}

export function ReservationStatusBadge({ status }: { status: ReservationStatus }) {
  return <Badge tone={RESERVATION_TONES[status]}>{RESERVATION_STATUS_LABELS[status]}</Badge>
}
