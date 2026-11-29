import type { CreateLeaseInput } from '../../data/store'
import type { AdjustmentIndex, PropertyType } from '../../data/types'
import { addMonths } from '../../lib/dates'
import { currentMonth } from '../../lib/demoClock'
import { defaultLeaseEndDate } from '../../lib/leaseSchedule'
import { onlyDigits } from '../../lib/masks'

export const WIZARD_STEPS = ['Imóvel', 'Inquilino', 'Locação', 'Contrato']
export const LAST_STEP_INDEX = WIZARD_STEPS.length - 1

const DEFAULT_LEASE_YEARS = 2
const DEFAULT_LATE_FEE_PERCENT = 2
const DEFAULT_MONTHLY_INTEREST_PERCENT = 1
const CPF_LENGTH = 11
const MIN_PHONE_LENGTH = 10
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type PropertyMode = 'existing' | 'new'

export interface PropertyFields {
  name: string
  zipCode: string
  street: string
  number: string
  neighborhood: string
  city: string
  type: PropertyType
  areaM2: string
  bedrooms: string
  bathrooms: string
  parkingSpots: string
}

export interface TenantFields {
  name: string
  cpf: string
  phone: string
  email: string
}

export interface LeaseFields {
  rentAmount: string
  dueDay: string
  startDate: string
  endDate: string
  adjustmentIndex: AdjustmentIndex
}

export interface ContractFile {
  fileName: string
  sizeLabel: string
}

export interface NewLeaseForm {
  propertyMode: PropertyMode
  existingPropertyId: string
  property: PropertyFields
  tenant: TenantFields
  lease: LeaseFields
  contract: ContractFile | null
}

export type FormErrors = Record<string, string>

export const DEMO_CONTRACT: ContractFile = {
  fileName: 'Contrato_Casa_Jardim_Europa.pdf',
  sizeLabel: '1,8 MB · Anexo de demonstração',
}

export function createEmptyForm(vacantPropertyId?: string): NewLeaseForm {
  const startDate = `${addMonths(currentMonth(), 1)}-01`
  return {
    propertyMode: vacantPropertyId ? 'existing' : 'new',
    existingPropertyId: vacantPropertyId ?? '',
    property: {
      name: '',
      zipCode: '',
      street: '',
      number: '',
      neighborhood: '',
      city: 'São Paulo, SP',
      type: 'house',
      areaM2: '',
      bedrooms: '',
      bathrooms: '',
      parkingSpots: '',
    },
    tenant: { name: '', cpf: '', phone: '', email: '' },
    lease: {
      rentAmount: '',
      dueDay: '5',
      startDate,
      endDate: defaultLeaseEndDate(startDate, DEFAULT_LEASE_YEARS),
      adjustmentIndex: 'IPCA',
    },
    contract: null,
  }
}

export function createDemoForm(): NewLeaseForm {
  const empty = createEmptyForm()
  return {
    ...empty,
    propertyMode: 'new',
    property: {
      name: 'Casa Jardim Europa',
      zipCode: '01450-000',
      street: 'Rua Bélgica',
      number: '210',
      neighborhood: 'Jardim Europa',
      city: 'São Paulo, SP',
      type: 'house',
      areaM2: '85',
      bedrooms: '2',
      bathrooms: '1',
      parkingSpots: '1',
    },
    tenant: {
      name: 'Pedro Henrique Santos',
      cpf: '123.456.789-09',
      phone: '(11) 98614-2200',
      email: 'pedro.henrique@exemplo.com',
    },
    lease: { ...empty.lease, rentAmount: '2100', dueDay: '5' },
    contract: DEMO_CONTRACT,
  }
}

export function validateStep(stepIndex: number, form: NewLeaseForm): FormErrors {
  const validators = [validateProperty, validateTenant, validateLease, validateContract]
  return validators[stepIndex](form)
}

export function propertyDisplayName(form: NewLeaseForm, existingName?: string): string {
  return form.propertyMode === 'existing' ? (existingName ?? '') : form.property.name
}

export function toCreateLeaseInput(form: NewLeaseForm): CreateLeaseInput {
  const { property, tenant, lease } = form
  return {
    property:
      form.propertyMode === 'existing'
        ? { existingPropertyId: form.existingPropertyId }
        : {
            newProperty: {
              name: property.name.trim(),
              address: `${property.street.trim()}, ${property.number.trim()}`,
              neighborhood: property.neighborhood.trim() || undefined,
              zipCode: property.zipCode || undefined,
              city: property.city.trim(),
              type: property.type,
              areaM2: Number(property.areaM2),
              bedrooms: Number(property.bedrooms || 0),
              bathrooms: Number(property.bathrooms || 0),
              parkingSpots: Number(property.parkingSpots || 0),
              listedRent: Number(lease.rentAmount),
            },
          },
    tenant: { name: tenant.name.trim(), cpf: tenant.cpf, phone: tenant.phone, email: tenant.email.trim() },
    lease: {
      rentAmount: Number(lease.rentAmount),
      dueDay: Number(lease.dueDay),
      startDate: lease.startDate,
      endDate: lease.endDate,
      adjustmentIndex: lease.adjustmentIndex,
      contractFileName: form.contract?.fileName ?? '',
      lateFeePercent: DEFAULT_LATE_FEE_PERCENT,
      monthlyInterestPercent: DEFAULT_MONTHLY_INTEREST_PERCENT,
    },
  }
}

function validateProperty(form: NewLeaseForm): FormErrors {
  if (form.propertyMode === 'existing') {
    return form.existingPropertyId ? {} : { existingPropertyId: 'Escolha um imóvel disponível.' }
  }
  const { name, street, number, city, areaM2 } = form.property
  return collectErrors({
    'property.name': !name.trim() && 'Informe como você identifica o imóvel.',
    'property.street': !street.trim() && 'Informe o endereço.',
    'property.number': !number.trim() && 'Informe o número.',
    'property.city': !city.trim() && 'Informe a cidade.',
    'property.areaM2': !(Number(areaM2) > 0) && 'Informe a área em m².',
  })
}

function validateTenant(form: NewLeaseForm): FormErrors {
  const { name, cpf, phone, email } = form.tenant
  return collectErrors({
    'tenant.name': !name.trim() && 'Informe o nome completo.',
    'tenant.cpf': onlyDigits(cpf).length !== CPF_LENGTH && 'Informe um CPF com 11 dígitos.',
    'tenant.phone': onlyDigits(phone).length < MIN_PHONE_LENGTH && 'Informe um telefone com DDD.',
    'tenant.email': !EMAIL_PATTERN.test(email.trim()) && 'Informe um e-mail válido.',
  })
}

function validateLease(form: NewLeaseForm): FormErrors {
  const { rentAmount, dueDay, startDate, endDate } = form.lease
  const day = Number(dueDay)
  return collectErrors({
    'lease.rentAmount': !(Number(rentAmount) > 0) && 'Informe o valor do aluguel.',
    'lease.dueDay': !(Number.isInteger(day) && day >= 1 && day <= 31) && 'Escolha um dia entre 1 e 31.',
    'lease.startDate': !startDate && 'Informe o início da locação.',
    'lease.endDate': (!endDate || endDate <= startDate) && 'O término deve ser depois do início.',
  })
}

function validateContract(form: NewLeaseForm): FormErrors {
  return form.contract ? {} : { contract: 'Anexe o contrato de locação para concluir.' }
}

function collectErrors(candidates: Record<string, string | false>): FormErrors {
  return Object.fromEntries(
    Object.entries(candidates).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
  )
}
