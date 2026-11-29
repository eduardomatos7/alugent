import { StatusBadge } from '../../../components/ui/StatusBadge'
import { formatDayMonth } from '../../../lib/format'
import type { ChargeDetails } from '../../../data/selectors'

type ChargeDueBadgeProps = Pick<ChargeDetails, 'charge' | 'status' | 'daysOverdue'>

export function ChargeDueBadge({ charge, status, daysOverdue }: ChargeDueBadgeProps) {
  if (status === 'paid') return <StatusBadge tone="success">Recebido</StatusBadge>
  if (status === 'overdue') {
    return (
      <StatusBadge tone="danger">
        {daysOverdue} {daysOverdue === 1 ? 'dia' : 'dias'} em atraso
      </StatusBadge>
    )
  }
  return <StatusBadge tone="warning">Vence em {formatDayMonth(charge.dueDate)}</StatusBadge>
}
