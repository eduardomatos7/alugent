import { getChargeDetails, getChargeStatus, type ChargeDetails } from './selectors'
import type { ChargeStatus, DemoData, Lease, Message, Property, Tenant } from './types'

export type TenantPaymentStatus = ChargeStatus | 'no_charge'

export interface TenantSummary {
  tenant: Tenant
  lease: Lease
  property: Property
  currentCharge?: ChargeDetails
  paymentStatus: TenantPaymentStatus
  lastMessage?: Message
}

const ATTENTION_ORDER: Record<TenantPaymentStatus, number> = { overdue: 0, pending: 1, paid: 2, no_charge: 3 }

export function getTenantSummaries(data: DemoData, month: string, today: string): TenantSummary[] {
  return data.leases
    .filter((lease) => lease.active)
    .map((lease) => buildSummary(data, lease, month, today))
    .sort((a, b) => ATTENTION_ORDER[a.paymentStatus] - ATTENTION_ORDER[b.paymentStatus])
}

export function needsAttention(summary: TenantSummary): boolean {
  return summary.paymentStatus === 'overdue' || summary.paymentStatus === 'pending'
}

function buildSummary(data: DemoData, lease: Lease, month: string, today: string): TenantSummary {
  const charge = data.charges.find((c) => c.leaseId === lease.id && c.referenceMonth === month)
  const lastMessage = data.messages
    .filter((message) => message.leaseId === lease.id)
    .sort((a, b) => b.sentAt.localeCompare(a.sentAt))[0]

  return {
    tenant: data.tenants.find((t) => t.id === lease.tenantId)!,
    lease,
    property: data.properties.find((p) => p.id === lease.propertyId)!,
    currentCharge: charge && getChargeDetails(data, charge, today),
    paymentStatus: charge ? getChargeStatus(charge, today) : 'no_charge',
    lastMessage,
  }
}
