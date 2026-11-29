import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { nowIso, today } from '../lib/demoClock'
import { createSeedData } from './seed'
import type { DemoData, Expense, Incident, Message, PaymentMethod } from './types'

/**
 * Single source of truth for the demo. Data lives in the browser (localStorage),
 * so the pitch never depends on a server. Pages should read data through the
 * selectors in `selectors.ts` and change it only through these actions, which
 * keeps the door open to swapping this for a real backend later.
 */

export interface RegisterPaymentInput {
  chargeId: string
  receivedAmount: number
  paidAt: string
  paymentMethod: PaymentMethod
  note?: string
}

interface DemoActions {
  registerPayment: (input: RegisterPaymentInput) => void
  addExpense: (expense: Omit<Expense, 'id'>) => void
  addIncident: (incident: Omit<Incident, 'id' | 'code' | 'createdAt' | 'updatedAt' | 'updates'>) => Incident
  logMessage: (message: Omit<Message, 'id' | 'sentAt' | 'simulated'>) => void
  resetDemo: () => void
}

export type DemoState = DemoData & DemoActions

const newId = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 8)}`

export const useDemoStore = create<DemoState>()(
  persist(
    (set, get) => ({
      ...createSeedData(),

      registerPayment: ({ chargeId, receivedAmount, paidAt, paymentMethod, note }) => {
        const { charges, leases, tenants } = get()
        const charge = charges.find((c) => c.id === chargeId)
        const lease = leases.find((l) => l.id === charge?.leaseId)
        const tenant = tenants.find((t) => t.id === lease?.tenantId)
        set((state) => ({
          charges: state.charges.map((c) =>
            c.id === chargeId ? { ...c, receivedAmount, paidAt, paymentMethod, note } : c,
          ),
          activity: [
            { id: newId('act'), date: today(), description: `Recebimento de ${tenant?.name.split(' ')[0] ?? 'inquilino'} registrado manualmente` },
            ...state.activity,
          ],
        }))
      },

      addExpense: (expense) =>
        set((state) => ({
          expenses: [{ ...expense, id: newId('exp') }, ...state.expenses],
          activity: [{ id: newId('act'), date: today(), description: `Despesa registrada: ${expense.description}` }, ...state.activity],
        })),

      addIncident: (input) => {
        const nextNumber = Math.max(0, ...get().incidents.map((i) => Number(i.code.replace('OC-', '')))) + 1
        const incident: Incident = {
          ...input,
          id: newId('inc'),
          code: `OC-${String(nextNumber).padStart(3, '0')}`,
          createdAt: today(),
          updatedAt: today(),
          updates: [{ id: newId('upd'), date: today(), title: 'Ocorrência criada', description: 'Registrada pelo proprietário.' }],
        }
        set((state) => ({
          incidents: [incident, ...state.incidents],
          activity: [{ id: newId('act'), date: today(), description: `Ocorrência ${incident.code} aberta` }, ...state.activity],
        }))
        return incident
      },

      logMessage: (message) =>
        set((state) => ({
          messages: [{ ...message, id: newId('msg'), sentAt: nowIso(), simulated: true }, ...state.messages],
        })),

      resetDemo: () => set(createSeedData()),
    }),
    { name: 'alugent-demo-v1', version: 1 },
  ),
)
