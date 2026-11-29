export interface Owner {
  name: string
  email: string
  phone: string
  city: string
  pixKey: string
  plan: string
  reminderDaysBefore: number
  preferredChannel: MessageChannel
}

export type PropertyType = 'apartment' | 'house' | 'commercial' | 'studio' | 'loft'

export interface Property {
  id: string
  number: number
  name: string
  building?: string
  address: string
  neighborhood?: string
  zipCode?: string
  city: string
  type: PropertyType
  areaM2: number
  bedrooms: number
  bathrooms: number
  parkingSpots: number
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
  lateFeePercent: number
  monthlyInterestPercent: number
  active: boolean
}

export interface RentAdjustment {
  id: string
  leaseId: string
  index: AdjustmentIndex
  indexPercent: number
  previousRent: number
  newRent: number
  effectiveDate: string
  appliedAt: string
}

export type PaymentMethod = 'pix' | 'bank_transfer' | 'cash' | 'boleto'

export interface Charge {
  id: string
  leaseId: string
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
  status?: IncidentStatus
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
  sentAt: string
  body: string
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
  rentAdjustments: RentAdjustment[]
  charges: Charge[]
  expenses: Expense[]
  incidents: Incident[]
  messages: Message[]
  activity: ActivityEvent[]
}
