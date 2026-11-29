import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { findPropertyDetails, type PropertyDetails } from '../../data/propertySelectors'
import { useDemoData } from '../../data/selectors'
import { today } from '../../lib/demoClock'

export function usePropertyDetails(): PropertyDetails | undefined {
  const { propertyId = '' } = useParams()
  const data = useDemoData()
  return useMemo(() => findPropertyDetails(data, propertyId, today()), [data, propertyId])
}
