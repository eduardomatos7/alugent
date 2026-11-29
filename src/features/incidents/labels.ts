import type { BadgeTone } from '../../components/ui/StatusBadge'
import type { IncidentPriority, IncidentStatus } from '../../data/types'

export const INCIDENT_PRIORITY: Record<IncidentPriority, { tone: BadgeTone; label: string }> = {
  low: { tone: 'neutral', label: 'Baixa' },
  medium: { tone: 'warning', label: 'Média' },
  high: { tone: 'danger', label: 'Alta' },
}

export const INCIDENT_STATUS: Record<IncidentStatus, { tone: BadgeTone; label: string }> = {
  triage: { tone: 'warning', label: 'Em triagem' },
  in_progress: { tone: 'success', label: 'Em andamento' },
  waiting: { tone: 'neutral', label: 'Aguardando' },
  resolved: { tone: 'success', label: 'Resolvida' },
}
