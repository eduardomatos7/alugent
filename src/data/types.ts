/** Domain model for the Alugent demo. All dates are ISO strings (YYYY-MM-DD). */

export interface Owner {
  name: string
  email: string
  phone: string
  city: string
  pixKey: string
  plan: string
}

export type PropertyType = 'apartment' | 'house' | 'commercial' | 'studio' | 'loft'

export interface Property {
  id: string
  /** Display order number shown on the property card (01, 02...). */
  number: number
  name: string
  building?: string
  address: string
  city: string
  type: PropertyType
  areaM2: number
  bedrooms: number
  bathrooms: number
  parkingSpots: number
  /** Rent asked when the property is vacant. */
  listedRent: number
}

export interface Tenant {
  id: string
  name: string
  email: string
  phone: string
  cpf: string
}

export type AdjustmentIndex = 'IPCA' | 'IGP-M'

export interface Lease {
  id: string
  propertyId: string
  tenantId: string
  rentAmount: number
  dueDay: number
  startDate: string
  endDate: string
  adjustmentIndex: AdjustmentIndex
  contractFileName: string
  /** Late fee charged once, as a percentage of the rent. */
  lateFeePercent: number
  /** Interest per month of delay, as a percentage of the rent. */
  monthlyInterestPercent: number
  active: boolean
}

export type PaymentMethod = 'pix' | 'bank_transfer' | 'cash' | 'boleto'

export interface Charge {
  id: string
  leaseId: string
  /** YYYY-MM */
  referenceMonth: string
  amount: number
  dueDate: string
  paidAt?: string
  receivedAmount?: number
  paymentMethod?: PaymentMethod
  note?: string
}

export type ChargeStatus = 'paid' | 'pending' | 'overdue'

export type ExpenseCategory = 'maintenance' | 'tax' | 'condo' | 'utilities' | 'other'

export interface Expense {
  id: string
  propertyId: string
  description: string
  amount: number
  date: string
  category: ExpenseCategory
  paid: boolean
}

export type IncidentPriority = 'low' | 'medium' | 'high'
export type IncidentStatus = 'triage' | 'in_progress' | 'waiting' | 'resolved'

export interface IncidentUpdate {
  id: string
  date: string
  title: string
  description: string
}

export interface Incident {
  id: string
  code: string
  propertyId: string
  title: string
  description: string
  priority: IncidentPriority
  status: IncidentStatus
  createdAt: string
  updatedAt: string
  photoUrls: string[]
  updates: IncidentUpdate[]
}

export type MessageChannel = 'whatsapp' | 'email'
export type MessageKind = 'upcoming_reminder' | 'due_today' | 'friendly_overdue'

export interface Message {
  id: string
  leaseId: string
  chargeId?: string
  channel: MessageChannel
  kind: MessageKind
  /** ISO date-time */
  sentAt: string
  body: string
  /** Demo messages are never really sent. */
  simulated: boolean
}

export interface ActivityEvent {
  id: string
  date: string
  description: string
}

export interface DemoData {
  owner: Owner
  properties: Property[]
  tenants: Tenant[]
  leases: Lease[]
  charges: Charge[]
  expenses: Expense[]
  incidents: Incident[]
  messages: Message[]
  activity: ActivityEvent[]
}
