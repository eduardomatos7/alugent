import { StatusBadge, type BadgeTone } from '../../components/ui/StatusBadge'
import type { ChargeStatus } from '../../data/types'

const config: Record<ChargeStatus, { tone: BadgeTone; label: string }> = {
  paid: { tone: 'success', label: 'Recebido' },
  pending: { tone: 'warning', label: 'Pendente' },
  overdue: { tone: 'danger', label: 'Atrasado' },
}

export function ChargeStatusBadge({ status }: { status: ChargeStatus }) {
  const { tone, label } = config[status]
  return <StatusBadge tone={tone}>{label}</StatusBadge>
}
