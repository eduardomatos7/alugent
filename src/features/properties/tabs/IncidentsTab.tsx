import { Plus } from 'lucide-react'
import { paths } from '../../../app/routes'
import { ButtonLink } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { StatusBadge } from '../../../components/ui/StatusBadge'
import { Table, TableCell, TableRow } from '../../../components/ui/Table'
import type { PropertyDetails } from '../../../data/propertySelectors'
import { formatDate } from '../../../lib/format'
import { INCIDENT_PRIORITY, INCIDENT_STATUS } from '../../incidents/labels'

export function IncidentsTab({ details: { incidents } }: { details: PropertyDetails }) {
  if (incidents.length === 0) {
    return (
      <Card className="flex flex-col items-start p-6">
        <h2 className="text-[15px] font-bold">Nenhuma ocorrência registrada</h2>
        <p className="mt-1 text-xs text-muted">Registre problemas e solicitações para manter o histórico do imóvel.</p>
        <ButtonLink to={paths.newIncident} className="mt-4">
          <Plus size={16} /> Registrar ocorrência
        </ButtonLink>
      </Card>
    )
  }

  return (
    <Table headers={['Ocorrência', 'Prioridade', 'Atualização', 'Status']}>
      {incidents.map((incident) => {
        const priority = INCIDENT_PRIORITY[incident.priority]
        const status = INCIDENT_STATUS[incident.status]
        return (
          <TableRow key={incident.id}>
            <TableCell className="font-bold">
              {incident.title} · {incident.code}
            </TableCell>
            <TableCell>
              <StatusBadge tone={priority.tone}>{priority.label}</StatusBadge>
            </TableCell>
            <TableCell className="text-muted">{formatDate(incident.updatedAt)}</TableCell>
            <TableCell>
              <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
            </TableCell>
          </TableRow>
        )
      })}
    </Table>
  )
}
