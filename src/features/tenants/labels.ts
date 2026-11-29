import type { BadgeTone } from '../../components/ui/StatusBadge'
import type { TenantPaymentStatus } from '../../data/tenantSelectors'

export const TENANT_PAYMENT_STATUS: Record<TenantPaymentStatus, { tone: BadgeTone; label: string }> = {
  paid: { tone: 'success', label: 'Em dia' },
  pending: { tone: 'warning', label: 'Pendente' },
  overdue: { tone: 'danger', label: 'Atrasado' },
  no_charge: { tone: 'neutral', label: 'Sem cobrança no mês' },
}
