import { dueDateFor, monthRange } from '../lib/dates'
import type { Charge, DemoData, Lease } from './types'

/**
 * Fictional portfolio used by the pitch demo. It mirrors the data shown in the
 * Figma prototype: 6 properties, 5 active leases, Ana's rent overdue in November.
 */

const leases: Lease[] = [
  {
    id: 'lease-ana',
    propertyId: 'prop-apto-302',
    tenantId: 'tenant-ana',
    rentAmount: 2800,
    dueDay: 20,
    startDate: '2026-06-20',
    endDate: '2028-06-19',
    adjustmentIndex: 'IPCA',
    contractFileName: 'Contrato de locação.pdf',
    lateFeePercent: 2,
    monthlyInterestPercent: 1,
    active: true,
  },
  {
    id: 'lease-rafael',
    propertyId: 'prop-casa-vila-mariana',
    tenantId: 'tenant-rafael',
    rentAmount: 2400,
    dueDay: 5,
    startDate: '2025-12-01',
    endDate: '2027-11-30',
    adjustmentIndex: 'IPCA',
    contractFileName: 'Contrato residencial.pdf',
    lateFeePercent: 2,
    monthlyInterestPercent: 1,
    active: true,
  },
  {
    id: 'lease-camila',
    propertyId: 'prop-apto-705',
    tenantId: 'tenant-camila',
    rentAmount: 3200,
    dueDay: 10,
    startDate: '2026-03-10',
    endDate: '2028-03-09',
    adjustmentIndex: 'IPCA',
    contractFileName: 'Contrato e vistoria.pdf',
    lateFeePercent: 2,
    monthlyInterestPercent: 1,
    active: true,
  },
  {
    id: 'lease-bruno',
    propertyId: 'prop-sala-08',
    tenantId: 'tenant-bruno',
    rentAmount: 1800,
    dueDay: 30,
    startDate: '2026-09-01',
    endDate: '2028-08-31',
    adjustmentIndex: 'IGP-M',
    contractFileName: 'Contrato comercial.pdf',
    lateFeePercent: 2,
    monthlyInterestPercent: 1,
    active: true,
  },
  {
    id: 'lease-julia',
    propertyId: 'prop-studio-204',
    tenantId: 'tenant-julia',
    rentAmount: 2300,
    dueDay: 25,
    startDate: '2026-06-25',
    endDate: '2028-06-24',
    adjustmentIndex: 'IPCA',
    contractFileName: 'Contrato studio.pdf',
    lateFeePercent: 2,
    monthlyInterestPercent: 1,
    active: true,
  },
]

/** November payments that already happened (the rest of November is still open). */
const NOVEMBER_PAYMENTS: Record<string, string> = {
  'lease-rafael': '2026-11-05',
  'lease-camila': '2026-11-10',
  'lease-julia': '2026-11-27',
}

const HISTORY_START = '2026-06'
const CURRENT_MONTH = '2026-11'

function buildCharges(): Charge[] {
  const charges: Charge[] = []
  for (const lease of leases) {
    const firstMonth = lease.startDate.slice(0, 7) > HISTORY_START ? lease.startDate.slice(0, 7) : HISTORY_START
    for (const month of monthRange(firstMonth, CURRENT_MONTH)) {
      const dueDate = dueDateFor(month, lease.dueDay)
      const charge: Charge = {
        id: `charge-${lease.id.replace('lease-', '')}-${month}`,
        leaseId: lease.id,
        referenceMonth: month,
        amount: lease.rentAmount,
        dueDate,
      }
      const paidAt = month < CURRENT_MONTH ? dueDate : NOVEMBER_PAYMENTS[lease.id]
      if (paidAt) {
        charge.paidAt = paidAt
        charge.receivedAmount = lease.rentAmount
        charge.paymentMethod = 'pix'
      }
      charges.push(charge)
    }
  }
  return charges
}

export function createSeedData(): DemoData {
  return {
    owner: {
      name: 'Mariana Oliveira',
      email: 'mariana.oliveira@exemplo.com',
      phone: '(11) 98141-3200',
      city: 'São Paulo, SP',
      pixKey: 'pix@exemplo.com.br',
      plan: 'Plano Essencial',
    },
    properties: [
      {
        id: 'prop-apto-302', number: 1, name: 'Apartamento 302', building: 'Residencial Aurora',
        address: 'Rua dos Pinheiros, 870', city: 'São Paulo, SP', type: 'apartment',
        areaM2: 68, bedrooms: 2, bathrooms: 2, parkingSpots: 1, listedRent: 2800,
      },
      {
        id: 'prop-casa-vila-mariana', number: 2, name: 'Casa Vila Mariana',
        address: 'Rua França Pinto, 412', city: 'São Paulo, SP', type: 'house',
        areaM2: 120, bedrooms: 3, bathrooms: 2, parkingSpots: 2, listedRent: 2400,
      },
      {
        id: 'prop-apto-705', number: 3, name: 'Apartamento 705',
        address: 'Av. Paulista, 1500', city: 'São Paulo, SP', type: 'apartment',
        areaM2: 86, bedrooms: 2, bathrooms: 2, parkingSpots: 1, listedRent: 3200,
      },
      {
        id: 'prop-sala-08', number: 4, name: 'Sala comercial 08',
        address: 'Rua Bela Vista, 120', city: 'São Paulo, SP', type: 'commercial',
        areaM2: 42, bedrooms: 0, bathrooms: 1, parkingSpots: 0, listedRent: 1800,
      },
      {
        id: 'prop-studio-204', number: 5, name: 'Studio 204',
        address: 'Rua Harmonia, 50', city: 'São Paulo, SP', type: 'studio',
        areaM2: 32, bedrooms: 1, bathrooms: 1, parkingSpots: 0, listedRent: 2300,
      },
      {
        id: 'prop-loft-1104', number: 6, name: 'Loft 1104',
        address: 'Alameda Santos, 340', city: 'São Paulo, SP', type: 'loft',
        areaM2: 45, bedrooms: 1, bathrooms: 1, parkingSpots: 1, listedRent: 2100,
      },
    ],
    tenants: [
      { id: 'tenant-ana', name: 'Ana Souza', email: 'ana.souza@email.com', phone: '(11) 99882-4510', cpf: '123.456.789-00' },
      { id: 'tenant-rafael', name: 'Rafael Costa', email: 'rafael.costa@email.com', phone: '(11) 98765-1203', cpf: '234.567.890-11' },
      { id: 'tenant-camila', name: 'Camila Alves', email: 'camila.alves@email.com', phone: '(11) 97654-3321', cpf: '345.678.901-22' },
      { id: 'tenant-bruno', name: 'Bruno Lima', email: 'bruno.lima@email.com', phone: '(11) 96543-8870', cpf: '456.789.012-33' },
      { id: 'tenant-julia', name: 'Júlia Martins', email: 'julia.martins@email.com', phone: '(11) 95432-6654', cpf: '567.890.123-44' },
    ],
    leases,
    charges: buildCharges(),
    expenses: [
      { id: 'exp-1', propertyId: 'prop-apto-302', description: 'Manutenção hidráulica', amount: 450, date: '2026-11-12', category: 'maintenance', paid: true },
      { id: 'exp-2', propertyId: 'prop-casa-vila-mariana', description: 'IPTU (parcela 11/12)', amount: 500, date: '2026-11-10', category: 'tax', paid: true },
      { id: 'exp-3', propertyId: 'prop-studio-204', description: 'Condomínio', amount: 300, date: '2026-11-08', category: 'condo', paid: true },
    ],
    incidents: [
      {
        id: 'inc-023', code: 'OC-023', propertyId: 'prop-studio-204', title: 'Reparo na torneira',
        description: 'Torneira da cozinha pingando constantemente.', priority: 'medium', status: 'in_progress',
        createdAt: '2026-11-22', updatedAt: '2026-11-27', photoUrls: [],
        updates: [
          { id: 'upd-1', date: '2026-11-22', title: 'Ocorrência criada', description: 'Relatada pela inquilina por WhatsApp.' },
          { id: 'upd-2', date: '2026-11-27', title: 'Encanador agendado', description: 'Visita marcada para 02 dez.' },
        ],
      },
      {
        id: 'inc-022', code: 'OC-022', propertyId: 'prop-sala-08', title: 'Quadro elétrico',
        description: 'Disjuntor desarmando com frequência.', priority: 'high', status: 'triage',
        createdAt: '2026-11-25', updatedAt: '2026-11-25', photoUrls: [],
        updates: [{ id: 'upd-3', date: '2026-11-25', title: 'Ocorrência criada', description: 'Aguardando avaliação de eletricista.' }],
      },
      {
        id: 'inc-021', code: 'OC-021', propertyId: 'prop-casa-vila-mariana', title: 'Pintura do muro',
        description: 'Muro externo com pintura descascando.', priority: 'low', status: 'waiting',
        createdAt: '2026-11-24', updatedAt: '2026-11-24', photoUrls: [],
        updates: [{ id: 'upd-4', date: '2026-11-24', title: 'Ocorrência criada', description: 'Orçamento solicitado.' }],
      },
    ],
    messages: [
      {
        id: 'msg-1', leaseId: 'lease-ana', chargeId: 'charge-ana-2026-11', channel: 'email', kind: 'upcoming_reminder',
        sentAt: '2026-11-18T09:00:00', simulated: true,
        body: 'Olá, Ana! Tudo bem? Passando para lembrar que o aluguel do Apartamento 302 vence em 20/11.',
      },
      {
        id: 'msg-2', leaseId: 'lease-julia', chargeId: 'charge-julia-2026-11', channel: 'whatsapp', kind: 'upcoming_reminder',
        sentAt: '2026-11-24T10:15:00', simulated: true,
        body: 'Olá, Júlia! Tudo bem? Passando para lembrar que o aluguel do Studio 204 vence em 25/11.',
      },
    ],
    activity: [
      { id: 'act-1', date: '2026-11-27', description: 'Recebimento de Júlia registrado manualmente' },
      { id: 'act-2', date: '2026-11-25', description: 'Ocorrência OC-022 aberta na Sala comercial 08' },
      { id: 'act-3', date: '2026-11-24', description: 'Lembrete de vencimento enviado para Júlia por WhatsApp' },
    ],
  }
}
