import type { BadgeTone } from '../../components/ui/StatusBadge'
import type { ContractStatus } from '../../data/contractSelectors'

export const CONTRACT_STATUS: Record<ContractStatus, { tone: BadgeTone; label: string }> = {
  active: { tone: 'success', label: 'Vigente' },
  adjustment_soon: { tone: 'warning', label: 'Reajuste próximo' },
  ending_soon: { tone: 'warning', label: 'Termina em breve' },
}
