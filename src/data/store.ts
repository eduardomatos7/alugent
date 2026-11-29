import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nowIso, today } from '../lib/demoClock'
import { firstName } from '../lib/names'
import { createSeedData } from './seed'
import type { ActivityEvent, DemoData, Expense, Incident, Message, PaymentMethod } from './types'

const STORAGE_KEY = 'alugent-demo'
const STORAGE_VERSION = 2

export interface RegisterPaymentInput {
  chargeId: string
  receivedAmount: number
  paidAt: string
  paymentMethod: PaymentMethod
  note?: string
}

export type NewMessage = Omit<Message, 'id' | 'sentAt' | 'simulated'>

interface DemoActions {
  registerPayment: (input: RegisterPaymentInput) => void
  addExpense: (expense: Omit<Expense, 'id'>) => void
  addIncident: (incident: Omit<Incident, 'id' | 'code' | 'createdAt' | 'updatedAt' | 'updates'>) => Incident
  logMessage: (message: NewMessage) => Message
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
              date: today(),
              title: 'Ocorrência criada',
              description: 'Registrada pelo proprietário.',
            },
          ],
        }
        set((state) => ({
          incidents: [incident, ...state.incidents],
          activity: withActivity(state.activity, `Ocorrência ${incident.code} aberta`),
        }))
        return incident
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

function findTenantNameByCharge(data: DemoData, chargeId: string): string {
  const charge = data.charges.find((c) => c.id === chargeId)
  return charge ? findTenantNameByLease(data, charge.leaseId) : 'inquilino'
}
