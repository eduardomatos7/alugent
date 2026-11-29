import type { AdjustmentIndex } from '../data/types'

export const ADJUSTMENT_ALERT_WINDOW_DAYS = 60

export const DEMO_ACCUMULATED_INDEX_PERCENT: Record<AdjustmentIndex, number> = {
  IPCA: 4.5,
  'IGP-M': 3.8,
}

export function adjustmentFactor(indexPercent: number): number {
  return 1 + indexPercent / 100
}

export function calculateAdjustedRent(rent: number, indexPercent: number): number {
  return Math.round(rent * adjustmentFactor(indexPercent) * 100) / 100
}
