/**
 * URL paths are in Portuguese (what the user sees in the browser);
 * everything else in the codebase is in English.
 */
export const paths = {
  dashboard: '/',
  properties: '/imoveis',
  property: (id = ':propertyId') => `/imoveis/${id}`,
  newLease: '/locacoes/nova',
  tenants: '/inquilinos',
  contracts: '/contratos',
  adjustments: '/contratos/reajustes',
  finance: '/financeiro',
  newExpense: '/financeiro/despesas/nova',
  charges: '/cobrancas',
  charge: (id = ':chargeId') => `/cobrancas/${id}`,
  registerPayment: (id = ':chargeId') => `/cobrancas/${id}/recebimento`,
  chargeReminder: (id = ':chargeId') => `/cobrancas/${id}/lembrete`,
  chargeHistory: (id = ':chargeId') => `/cobrancas/${id}/historico`,
  incidents: '/ocorrencias',
  newIncident: '/ocorrencias/nova',
  incident: (id = ':incidentId') => `/ocorrencias/${id}`,
  settings: '/configuracoes',
} as const
