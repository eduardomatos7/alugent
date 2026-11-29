import { findContractSummary, type ContractSummary } from './contractSelectors'
import { getChargeDetails, type ChargeDetails } from './selectors'
import type { DemoData, Expense, Incident, Lease, Property, Tenant } from './types'

export type OccupancyStatus = 'occupied' | 'vacant'

export interface PropertySummary {
  property: Property
  occupancy: OccupancyStatus
  lease?: Lease
  tenant?: Tenant
  overdueCount: number
  openIncidentsCount: number
}

export interface PropertyActivity {
  id: string
  date: string
  title: string
  description: string
}

export interface PropertyDetails extends PropertySummary {
  charges: ChargeDetails[]
  currentCharge?: ChargeDetails
  expenses: Expense[]
  incidents: Incident[]
  contract?: ContractSummary
  recentActivity: PropertyActivity[]
}

const RECENT_ACTIVITY_LIMIT = 4

export function getPropertySummaries(data: DemoData, today: string): PropertySummary[] {
  return [...data.properties].sort((a, b) => a.number - b.number).map((property) => buildSummary(data, property, today))
}

export function findPropertyDetails(data: DemoData, propertyId: string, today: string): PropertyDetails | undefined {
  const property = data.properties.find((p) => p.id === propertyId)
  if (!property) return undefined

  const summary = buildSummary(data, property, today)
  const charges = getLeaseCharges(data, summary.lease, today)
  const incidents = data.incidents
    .filter((incident) => incident.propertyId === propertyId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))

  return {
    ...summary,
    charges,
    currentCharge: charges.find((c) => c.charge.referenceMonth === today.slice(0, 7)),
    expenses: data.expenses
      .filter((expense) => expense.propertyId === propertyId)
      .sort((a, b) => b.date.localeCompare(a.date)),
    incidents,
    contract: summary.lease && findContractSummary(data, summary.lease.id, today),
    recentActivity: buildRecentActivity(data, charges, incidents, summary.lease),
  }
}

function buildSummary(data: DemoData, property: Property, today: string): PropertySummary {
  const lease = data.leases.find((l) => l.propertyId === property.id && l.active)
  const tenant = lease && data.tenants.find((t) => t.id === lease.tenantId)
  const overdueCount = getLeaseCharges(data, lease, today).filter((c) => c.status === 'overdue').length
  const openIncidentsCount = data.incidents.filter(
    (incident) => incident.propertyId === property.id && incident.status !== 'resolved',
  ).length

  return { property, occupancy: lease ? 'occupied' : 'vacant', lease, tenant, overdueCount, openIncidentsCount }
}

function getLeaseCharges(data: DemoData, lease: Lease | undefined, today: string): ChargeDetails[] {
  if (!lease) return []
  return data.charges
    .filter((charge) => charge.leaseId === lease.id)
    .map((charge) => getChargeDetails(data, charge, today))
    .sort((a, b) => b.charge.dueDate.localeCompare(a.charge.dueDate))
}

function buildRecentActivity(
  data: DemoData,
  charges: ChargeDetails[],
  incidents: Incident[],
  lease: Lease | undefined,
): PropertyActivity[] {
  const chargeEvents = charges.flatMap(({ charge, status }): PropertyActivity[] => {
    if (status === 'paid') {
      return [
        {
          id: `paid-${charge.id}`,
          date: charge.paidAt!,
          title: 'Aluguel recebido',
          description: 'Recebimento registrado pelo proprietário.',
        },
      ]
    }
    if (status === 'overdue') {
      return [
        {
          id: `overdue-${charge.id}`,
          date: charge.dueDate,
          title: 'Aluguel venceu',
          description: 'Pagamento aguarda registro manual.',
        },
      ]
    }
    return []
  })

  const messageEvents = data.messages
    .filter((message) => message.leaseId === lease?.id)
    .map((message) => ({
      id: message.id,
      date: message.sentAt.slice(0, 10),
      title: 'Lembrete enviado',
      description: message.channel === 'whatsapp' ? 'Enviado por WhatsApp.' : 'Enviado por e-mail.',
    }))

  const incidentEvents = incidents.map((incident) => ({
    id: incident.id,
    date: incident.createdAt,
    title: `Ocorrência ${incident.code} aberta`,
    description: incident.title,
  }))

  return [...chargeEvents, ...messageEvents, ...incidentEvents]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, RECENT_ACTIVITY_LIMIT)
}
