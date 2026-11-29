import { useShallow } from 'zustand/react/shallow'
import { addMonths, daysBetween, monthRange, parseIsoDate, toIsoDate } from '../lib/dates'
import { formatMonthShort } from '../lib/format'
import { useDemoStore } from './store'
import type { Charge, ChargeStatus, DemoData, Lease, Message, Property, RentAdjustment, Tenant } from './types'

export function useDemoData(): DemoData {
  return useDemoStore(
    useShallow((s) => ({
      owner: s.owner,
      properties: s.properties,
      tenants: s.tenants,
      leases: s.leases,
      rentAdjustments: s.rentAdjustments,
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

export function getMonthlyHistory(data: DemoData, endMonth: string, count = 6): MonthPoint[] {
  return monthRange(addMonths(endMonth, -(count - 1)), endMonth).map((month) => {
    const summary = getMonthSummary(data, month)
    return { month, label: formatMonthShort(month), expected: summary.expected, received: summary.received }
  })
}

export function findChargeDetails(data: DemoData, chargeId: string, today: string): ChargeDetails | undefined {
  const charge = data.charges.find((c) => c.id === chargeId)
  return charge && getChargeDetails(data, charge, today)
}

export function getMonthCharges(data: DemoData, month: string, today: string): ChargeDetails[] {
  return data.charges
    .filter((c) => c.referenceMonth === month)
    .map((c) => getChargeDetails(data, c, today))
    .sort((a, b) => a.charge.dueDate.localeCompare(b.charge.dueDate))
}

export function getOpenCharges(data: DemoData, month: string, today: string): ChargeDetails[] {
  return getMonthCharges(data, month, today).filter((details) => details.status !== 'paid')
}

export function getChargeMessages(data: DemoData, chargeId: string): Message[] {
  return newestFirst(data.messages.filter((m) => m.chargeId === chargeId))
}

export function getMonthMessages(data: DemoData, month: string): Message[] {
  return newestFirst(data.messages.filter((m) => m.sentAt.startsWith(month)))
}

export interface MessageDetails {
  message: Message
  tenant: Tenant
}

export function getRecentMessages(data: DemoData, limit: number): MessageDetails[] {
  return newestFirst(data.messages)
    .slice(0, limit)
    .map((message) => {
      const lease = data.leases.find((l) => l.id === message.leaseId)
      return { message, tenant: data.tenants.find((t) => t.id === lease?.tenantId)! }
    })
}

function newestFirst(messages: Message[]): Message[] {
  return [...messages].sort((a, b) => b.sentAt.localeCompare(a.sentAt))
}

function nextAnniversaryAfter(startDate: string, referenceDate: string): string {
  const start = parseIsoDate(startDate)
  const year = parseIsoDate(referenceDate).getFullYear()
  for (let y = year; y <= year + 1; y++) {
    const candidate = toIsoDate(new Date(y, start.getMonth(), start.getDate()))
    if (candidate > referenceDate && candidate > startDate) return candidate
  }
  return toIsoDate(new Date(year + 1, start.getMonth(), start.getDate()))
}

export function getLatestRentAdjustment(data: DemoData, leaseId: string): RentAdjustment | undefined {
  return data.rentAdjustments
    .filter((adjustment) => adjustment.leaseId === leaseId)
    .sort((a, b) => b.effectiveDate.localeCompare(a.effectiveDate))[0]
}

export function getNextAdjustmentDate(data: DemoData, lease: Lease, today: string): string {
  const lastEffectiveDate = getLatestRentAdjustment(data, lease.id)?.effectiveDate
  const referenceDate = lastEffectiveDate && lastEffectiveDate > today ? lastEffectiveDate : today
  return nextAnniversaryAfter(lease.startDate, referenceDate)
}

export interface UpcomingAdjustment {
  lease: Lease
  property: Property
  tenant: Tenant
  date: string
  daysLeft: number
}

export function getUpcomingAdjustments(
  data: DemoData,
  today: string,
  withinDays = Number.POSITIVE_INFINITY,
): UpcomingAdjustment[] {
  return data.leases
    .filter((l) => l.active)
    .map((lease) => {
      const date = getNextAdjustmentDate(data, lease, today)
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

export interface UpcomingLeaseEnd {
  lease: Lease
  property: Property
  tenant: Tenant
  daysLeft: number
}

export function getLeasesByEndDate(data: DemoData, today: string): UpcomingLeaseEnd[] {
  return data.leases
    .filter((l) => l.active && l.endDate >= today)
    .map((lease) => ({
      lease,
      daysLeft: daysBetween(today, lease.endDate),
      property: data.properties.find((p) => p.id === lease.propertyId)!,
      tenant: data.tenants.find((t) => t.id === lease.tenantId)!,
    }))
    .sort((a, b) => a.lease.endDate.localeCompare(b.lease.endDate))
}

export function getOpenIncidents(data: DemoData) {
  return data.incidents.filter((i) => i.status !== 'resolved')
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0)
}
