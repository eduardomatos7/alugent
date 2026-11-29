import { StatusBadge } from '../../../components/ui/StatusBadge'
import type { IncidentPriority, IncidentStatus } from '../../../data/types'
import { INCIDENT_PRIORITY, INCIDENT_STATUS } from '../labels'

export function IncidentStatusBadge({ status }: { status: IncidentStatus }) {
  const { tone, label } = INCIDENT_STATUS[status]
  return <StatusBadge tone={tone}>{label}</StatusBadge>
}

export function IncidentPriorityBadge({ priority }: { priority: IncidentPriority }) {
  const { tone, label } = INCIDENT_PRIORITY[priority]
  return <StatusBadge tone={tone}>{label}</StatusBadge>
}
