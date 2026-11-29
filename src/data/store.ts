import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nowIso, today } from '../lib/demoClock'
import { formatCurrency } from '../lib/format'
import { firstName } from '../lib/names'
import { calculateAdjustedRent } from '../lib/rentAdjustment'
import { createSeedData } from './seed'
import { firstDueDate } from '../lib/leaseSchedule'
import type {
  ActivityEvent,
  Charge,
  DemoData,
  Expense,
  Incident,
  IncidentStatus,
  IncidentUpdate,
  Lease,
  Message,
  Owner,
  PaymentMethod,
  Property,
  RentAdjustment,
  Tenant,
} from './types'

const STORAGE_KEY = 'alugent-demo'
const STORAGE_VERSION = 5

export interface RegisterPaymentInput {
  chargeId: string
  receivedAmount: number
  paidAt: string
  paymentMethod: PaymentMethod
  note?: string
}

export type NewMessage = Omit<Message, 'id' | 'sentAt' | 'simulated'>

export type NewIncident = Omit<Incident, 'id' | 'code' | 'createdAt' | 'updatedAt' | 'updates'>

export interface AddIncidentUpdateInput {
  incidentId: string
  title: string
  description: string
  status: IncidentStatus
}

export type PropertySelection = { existingPropertyId: string } | { newProperty: Omit<Property, 'id' | 'number'> }

export interface CreateLeaseInput {
  property: PropertySelection
  tenant: Omit<Tenant, 'id'>
  lease: Omit<Lease, 'id' | 'propertyId' | 'tenantId' | 'active'>
}

export interface ApplyRentAdjustmentInput {
  leaseId: string
  indexPercent: number
  effectiveDate: string
}

interface DemoActions {
  registerPayment: (input: RegisterPaymentInput) => void
  addExpense: (expense: Omit<Expense, 'id'>) => void
  addIncident: (incident: NewIncident) => Incident
  addIncidentUpdate: (input: AddIncidentUpdateInput) => void
  logMessage: (message: NewMessage) => Message
  applyRentAdjustment: (input: ApplyRentAdjustmentInput) => RentAdjustment | undefined
  createLease: (input: CreateLeaseInput) => Lease
  updateOwner: (changes: Partial<Omit<Owner, 'plan'>>) => void
  resetDemo: () => void
}

export type DemoState = DemoData & DemoActions

const CHANNEL_LABELS: Record<Message['channel'], string> = { whatsapp: 'WhatsApp', email: 'e-mail' }

const newId = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 8)}`

const withActivity = (activity: ActivityEvent[], description: string): ActivityEvent[] => [
  { id: newId('act'), date: today(), description },
  ...activity,
]

export const useDemoStore = create<DemoState>()(
  persist(
    (set, get) => ({
      ...createSeedData(),

      registerPayment: ({ chargeId, receivedAmount, paidAt, paymentMethod, note }) => {
        const tenantName = findTenantNameByCharge(get(), chargeId)
        set((state) => ({
          charges: state.charges.map((charge) =>
            charge.id === chargeId ? { ...charge, receivedAmount, paidAt, paymentMethod, note } : charge,
          ),
          activity: withActivity(state.activity, `Recebimento de ${firstName(tenantName)} registrado manualmente`),
        }))
      },

      addExpense: (expense) =>
        set((state) => ({
          expenses: [{ ...expense, id: newId('exp') }, ...state.expenses],
          activity: withActivity(state.activity, `Despesa registrada: ${expense.description}`),
        })),

      addIncident: (input) => {
        const nextNumber = Math.max(0, ...get().incidents.map((i) => Number(i.code.replace('OC-', '')))) + 1
        const incident: Incident = {
          ...input,
          id: newId('inc'),
          code: `OC-${String(nextNumber).padStart(3, '0')}`,
          createdAt: today(),
          updatedAt: today(),
          updates: [
            {
              id: newId('upd'),
              date: nowIso(),
              title: 'Ocorrência criada',
              description:
                input.photoUrls.length > 0
                  ? 'Problema registrado com fotografia.'
                  : 'Problema registrado pelo proprietário.',
              status: input.status,
            },
          ],
        }
        set((state) => ({
          incidents: [incident, ...state.incidents],
          activity: withActivity(state.activity, `Ocorrência ${incident.code} aberta: ${incident.title}`),
        }))
        return incident
      },

      addIncidentUpdate: ({ incidentId, title, description, status }) => {
        const update: IncidentUpdate = { id: newId('upd'), date: nowIso(), title, description, status }
        const incident = get().incidents.find((i) => i.id === incidentId)
        set((state) => ({
          incidents: state.incidents.map((i) =>
            i.id === incidentId ? { ...i, status, updatedAt: today(), updates: [...i.updates, update] } : i,
          ),
          activity: withActivity(state.activity, `Ocorrência ${incident?.code ?? ''} atualizada: ${title}`),
        }))
      },

      logMessage: (input) => {
        const message: Message = { ...input, id: newId('msg'), sentAt: nowIso(), simulated: true }
        const tenantName = findTenantNameByLease(get(), input.leaseId)
        set((state) => ({
          messages: [message, ...state.messages],
          activity: withActivity(
            state.activity,
            `Lembrete enviado para ${firstName(tenantName)} por ${CHANNEL_LABELS[input.channel]}`,
          ),
        }))
        return message
      },

      applyRentAdjustment: ({ leaseId, indexPercent, effectiveDate }) => {
        const lease = get().leases.find((l) => l.id === leaseId)
        if (!lease) return undefined

        const adjustment: RentAdjustment = {
          id: newId('adj'),
          leaseId,
          index: lease.adjustmentIndex,
          indexPercent,
          previousRent: lease.rentAmount,
          newRent: calculateAdjustedRent(lease.rentAmount, indexPercent),
          effectiveDate,
          appliedAt: today(),
        }
        const propertyName = findPropertyNameByLease(get(), leaseId)
        set((state) => ({
          leases: state.leases.map((l) => (l.id === leaseId ? { ...l, rentAmount: adjustment.newRent } : l)),
          rentAdjustments: [adjustment, ...state.rentAdjustments],
          activity: withActivity(
            state.activity,
            `Reajuste aplicado em ${propertyName}: ${formatCurrency(adjustment.previousRent)} para ${formatCurrency(adjustment.newRent)}`,
          ),
        }))
        return adjustment
      },

      createLease: (input) => {
        const { properties } = get()
        const property = resolveProperty(input.property, properties)
        const isNewProperty = !properties.some((p) => p.id === property.id)
        const tenant: Tenant = { ...input.tenant, id: newId('tenant') }
        const lease: Lease = {
          ...input.lease,
          id: newId('lease'),
          propertyId: property.id,
          tenantId: tenant.id,
          active: true,
        }
        const firstDue = firstDueDate(lease.startDate, lease.dueDay)
        const firstCharge: Charge = {
          id: `charge-${lease.id}-${firstDue.slice(0, 7)}`,
          leaseId: lease.id,
          referenceMonth: firstDue.slice(0, 7),
          amount: lease.rentAmount,
          dueDate: firstDue,
        }

        set((state) => ({
          properties: isNewProperty ? [...state.properties, property] : state.properties,
          tenants: [...state.tenants, tenant],
          leases: [...state.leases, lease],
          charges: [...state.charges, firstCharge],
          activity: withActivity(state.activity, `Nova locação cadastrada: ${property.name} · ${tenant.name}`),
        }))
        return lease
      },

      updateOwner: (changes) => set((state) => ({ owner: { ...state.owner, ...changes } })),

      resetDemo: () => set(createSeedData()),
    }),
    {
      name: STORAGE_KEY,
      version: STORAGE_VERSION,
      migrate: () => createSeedData(),
    },
  ),
)

function findTenantNameByLease(data: DemoData, leaseId: string): string {
  const lease = data.leases.find((l) => l.id === leaseId)
  return data.tenants.find((t) => t.id === lease?.tenantId)?.name ?? 'inquilino'
}

function resolveProperty(selection: PropertySelection, properties: Property[]): Property {
  if ('existingPropertyId' in selection) {
    return properties.find((p) => p.id === selection.existingPropertyId)!
  }
  return {
    ...selection.newProperty,
    id: newId('prop'),
    number: Math.max(0, ...properties.map((p) => p.number)) + 1,
  }
}

function findPropertyNameByLease(data: DemoData, leaseId: string): string {
  const lease = data.leases.find((l) => l.id === leaseId)
  return data.properties.find((p) => p.id === lease?.propertyId)?.name ?? 'imóvel'
}

function findTenantNameByCharge(data: DemoData, chargeId: string): string {
  const charge = data.charges.find((c) => c.id === chargeId)
  return charge ? findTenantNameByLease(data, charge.leaseId) : 'inquilino'
}
