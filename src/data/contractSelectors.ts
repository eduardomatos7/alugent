import { daysBetween } from '../lib/dates'
import { ADJUSTMENT_ALERT_WINDOW_DAYS } from '../lib/rentAdjustment'
import { getNextAdjustmentDate } from './selectors'
import type { DemoData, Lease, Property, Tenant } from './types'

export const LEASE_END_ALERT_WINDOW_DAYS = 90

export type ContractStatus = 'active' | 'adjustment_soon' | 'ending_soon'

export interface ContractSummary {
  lease: Lease
  property: Property
  tenant: Tenant
  nextAdjustmentDate: string
  status: ContractStatus
}

export function getContractSummaries(data: DemoData, today: string): ContractSummary[] {
  return data.leases
    .filter((lease) => lease.active)
    .map((lease) => buildSummary(data, lease, today))
    .sort((a, b) => a.nextAdjustmentDate.localeCompare(b.nextAdjustmentDate))
}

export function findContractSummary(data: DemoData, leaseId: string, today: string): ContractSummary | undefined {
  const lease = data.leases.find((l) => l.id === leaseId)
  return lease && buildSummary(data, lease, today)
}

function buildSummary(data: DemoData, lease: Lease, today: string): ContractSummary {
  const nextAdjustmentDate = getNextAdjustmentDate(data, lease, today)
  return {
    lease,
    property: data.properties.find((p) => p.id === lease.propertyId)!,
    tenant: data.tenants.find((t) => t.id === lease.tenantId)!,
    nextAdjustmentDate,
    status: contractStatus(lease, nextAdjustmentDate, today),
  }
}

function contractStatus(lease: Lease, nextAdjustmentDate: string, today: string): ContractStatus {
  if (daysBetween(today, lease.endDate) <= LEASE_END_ALERT_WINDOW_DAYS) return 'ending_soon'
  if (daysBetween(today, nextAdjustmentDate) <= ADJUSTMENT_ALERT_WINDOW_DAYS) return 'adjustment_soon'
  return 'active'
}
