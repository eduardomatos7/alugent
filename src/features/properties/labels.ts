import type { BadgeTone } from '../../components/ui/StatusBadge'
import type { OccupancyStatus } from '../../data/propertySelectors'
import type { Property, PropertyType } from '../../data/types'
import { pluralize } from '../../lib/text'

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  apartment: 'Apartamento',
  house: 'Casa',
  commercial: 'Comercial',
  studio: 'Studio',
  loft: 'Loft',
}

export const OCCUPANCY: Record<OccupancyStatus, { tone: BadgeTone; label: string }> = {
  occupied: { tone: 'success', label: 'Ocupado' },
  vacant: { tone: 'neutral', label: 'Disponível' },
}

export function describePropertyFeatures(property: Property): string {
  const rooms =
    property.bedrooms > 0
      ? pluralize(property.bedrooms, 'quarto', 'quartos')
      : pluralize(property.bathrooms, 'banheiro', 'banheiros')
  return `${PROPERTY_TYPE_LABELS[property.type]} · ${property.areaM2} m² · ${rooms}`
}
