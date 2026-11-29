import type { DemoData, Incident, IncidentPriority, Property, Tenant } from './types'

export interface IncidentSummary {
  incident: Incident
  property: Property
  tenant?: Tenant
}

const PRIORITY_ORDER: Record<IncidentPriority, number> = { high: 0, medium: 1, low: 2 }

export function isIncidentOpen(incident: Incident): boolean {
  return incident.status !== 'resolved'
}

export function getIncidentSummaries(data: DemoData): IncidentSummary[] {
  return data.incidents.map((incident) => buildSummary(data, incident)).sort(byOpenThenPriorityThenRecency)
}

export function findIncidentSummary(data: DemoData, incidentId: string): IncidentSummary | undefined {
  const incident = data.incidents.find((i) => i.id === incidentId)
  return incident && buildSummary(data, incident)
}

export function findCurrentTenant(data: DemoData, propertyId: string): Tenant | undefined {
  const lease = data.leases.find((l) => l.propertyId === propertyId && l.active)
  return lease && data.tenants.find((t) => t.id === lease.tenantId)
}

function buildSummary(data: DemoData, incident: Incident): IncidentSummary {
  return {
    incident,
    property: data.properties.find((p) => p.id === incident.propertyId)!,
    tenant: findCurrentTenant(data, incident.propertyId),
  }
}

function byOpenThenPriorityThenRecency(a: IncidentSummary, b: IncidentSummary): number {
  const openDifference = Number(isIncidentOpen(b.incident)) - Number(isIncidentOpen(a.incident))
  if (openDifference !== 0) return openDifference
  const priorityDifference = PRIORITY_ORDER[a.incident.priority] - PRIORITY_ORDER[b.incident.priority]
  if (priorityDifference !== 0) return priorityDifference
  return b.incident.updatedAt.localeCompare(a.incident.updatedAt)
}
