import { Plus } from 'lucide-react'
import { paths } from '../../../app/routes'
import { ButtonLink } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Table, TableCell, TableRow } from '../../../components/ui/Table'
import type { PropertyDetails } from '../../../data/propertySelectors'
import { formatDate } from '../../../lib/format'
import { IncidentPriorityBadge, IncidentStatusBadge } from '../../incidents/components/IncidentBadges'
import { IncidentTitleLink } from '../../incidents/components/IncidentTitleLink'

export function IncidentsTab({ details: { property, incidents } }: { details: PropertyDetails }) {
  if (incidents.length === 0) {
    return (
      <Card className="flex flex-col items-start p-6">
        <h2 className="text-[15px] font-bold">Nenhuma ocorrência registrada</h2>
        <p className="mt-1 text-xs text-muted">Registre problemas e solicitações para manter o histórico do imóvel.</p>
        <ButtonLink to={paths.newIncidentFor(property.id)} className="mt-4">
          <Plus size={16} /> Registrar ocorrência
        </ButtonLink>
      </Card>
    )
  }

  return (
    <Table headers={['Ocorrência', 'Prioridade', 'Atualização', 'Status']}>
      {incidents.map((incident) => (
        <TableRow key={incident.id}>
          <TableCell>
            <IncidentTitleLink incident={incident} />
          </TableCell>
          <TableCell>
            <IncidentPriorityBadge priority={incident.priority} />
          </TableCell>
          <TableCell className="text-muted">{formatDate(incident.updatedAt)}</TableCell>
          <TableCell>
            <IncidentStatusBadge status={incident.status} />
          </TableCell>
        </TableRow>
      ))}
    </Table>
  )
}
