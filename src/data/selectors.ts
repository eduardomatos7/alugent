import { useShallow } from 'zustand/react/shallow'
import { addMonths, daysBetween, monthRange, parseIsoDate, toIsoDate } from '../lib/dates'
import { formatMonthShort } from '../lib/format'
import { useDemoStore } from './store'
import type { Charge, ChargeStatus, DemoData, Lease, Property, Tenant } from './types'

/** Reads all demo data with a stable reference (re-renders only when a slice changes). */
export function useDemoData(): DemoData {
  return useDemoStore(
    useShallow((s) => ({
      owner: s.owner,
      properties: s.properties,
      tenants: s.tenants,
      leases: s.leases,
      charges: s.charges,
      expenses: s.expenses,
      incidents: s.incidents,
      messages: s.messages,
      activity: s.activity,
    })),
  )
}

export function getChargeStatus(charge: Charge, today: string): ChargeStatus {
  if (charge.paidAt) return 'paid'
  return charge.dueDate < today ? 'overdue' : 'pending'
}

export interface ChargeDetails {
  charge: Charge
  status: ChargeStatus
  lease: Lease
  tenant: Tenant
  property: Property
  daysOverdue: number
}

export function getChargeDetails(data: DemoData, charge: Charge, today: string): ChargeDetails {
  const lease = data.leases.find((l) => l.id === charge.leaseId)!
  const status = getChargeStatus(charge, today)
  return {
    charge,
    status,
    lease,
    tenant: data.tenants.find((t) => t.id === lease.tenantId)!,
    property: data.properties.find((p) => p.id === lease.propertyId)!,
    daysOverdue: status === 'overdue' ? daysBetween(charge.dueDate, today) : 0,
  }
}

export interface MonthSummary {
  expected: number
  received: number
  open: number
  openCount: number
  activeLeases: number
  occupiedProperties: number
  totalProperties: number
  expenses: number
}

export function getMonthSummary(data: DemoData, month: string): MonthSummary {
  const monthCharges = data.charges.filter((c) => c.referenceMonth === month)
  const paid = monthCharges.filter((c) => c.paidAt)
  const unpaid = monthCharges.filter((c) => !c.paidAt)
  const activeLeases = data.leases.filter((l) => l.active)
  return {
    expected: sum(monthCharges.map((c) => c.amount)),
    received: sum(paid.map((c) => c.receivedAmount ?? c.amount)),
    open: sum(unpaid.map((c) => c.amount)),
    openCount: unpaid.length,
    activeLeases: activeLeases.length,
    occupiedProperties: new Set(activeLeases.map((l) => l.propertyId)).size,
    totalProperties: data.properties.length,
    expenses: sum(data.expenses.filter((e) => e.date.startsWith(month)).map((e) => e.amount)),
  }
}

export interface MonthPoint {
  month: string
  label: string
  expected: number
  received: number
}

/** Expected vs. received rent for the `count` months ending at `endMonth`. */
export function getMonthlyHistory(data: DemoData, endMonth: string, count = 6): MonthPoint[] {
  return monthRange(addMonths(endMonth, -(count - 1)), endMonth).map((month) => {
    const summary = getMonthSummary(data, month)
    return { month, label: formatMonthShort(month), expected: summary.expected, received: summary.received }
  })
}

/** Unpaid charges of a month, earliest due date first. */
export function getOpenCharges(data: DemoData, month: string, today: string): ChargeDetails[] {
  return data.charges
    .filter((c) => c.referenceMonth === month && !c.paidAt)
    .map((c) => getChargeDetails(data, c, today))
    .sort((a, b) => a.charge.dueDate.localeCompare(b.charge.dueDate))
}

/** Next anniversary of the lease start date, when the rent must be adjusted. */
export function getNextAdjustmentDate(lease: Lease, today: string): string {
  const start = parseIsoDate(lease.startDate)
  const year = parseIsoDate(today).getFullYear()
  for (let y = year; y <= year + 1; y++) {
    const candidate = toIsoDate(new Date(y, start.getMonth(), start.getDate()))
    if (candidate > today && candidate > lease.startDate) return candidate
  }
  return toIsoDate(new Date(year + 1, start.getMonth(), start.getDate()))
}

export interface UpcomingAdjustment {
  lease: Lease
  property: Property
  tenant: Tenant
  date: string
  daysLeft: number
}

export function getUpcomingAdjustments(data: DemoData, today: string, withinDays = 60): UpcomingAdjustment[] {
  return data.leases
    .filter((l) => l.active)
    .map((lease) => {
      const date = getNextAdjustmentDate(lease, today)
      return {
        lease,
        date,
        daysLeft: daysBetween(today, date),
        property: data.properties.find((p) => p.id === lease.propertyId)!,
        tenant: data.tenants.find((t) => t.id === lease.tenantId)!,
      }
    })
    .filter((a) => a.daysLeft <= withinDays)
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function getOpenIncidents(data: DemoData) {
  return data.incidents.filter((i) => i.status !== 'resolved')
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0)
}
