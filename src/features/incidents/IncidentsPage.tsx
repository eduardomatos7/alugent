import { ArrowRight, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { paths } from '../../app/routes'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { SegmentedControl, type SegmentedOption } from '../../components/ui/SegmentedControl'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { Table, TableCell, TableRow } from '../../components/ui/Table'
import { getIncidentSummaries, isIncidentOpen, type IncidentSummary } from '../../data/incidentSelectors'
import { useDemoData } from '../../data/selectors'
import { formatDate } from '../../lib/format'
import { pluralize } from '../../lib/text'
import { IncidentPriorityBadge, IncidentStatusBadge } from './components/IncidentBadges'
import { IncidentTitleLink } from './components/IncidentTitleLink'

type IncidentFilter = 'open' | 'resolved' | 'all'

const FILTER_OPTIONS: SegmentedOption<IncidentFilter>[] = [
  { value: 'open', label: 'Abertas' },
  { value: 'resolved', label: 'Resolvidas' },
  { value: 'all', label: 'Todas' },
]

const WORKFLOW_STEPS = ['Foto', 'Descrição', 'Providências', 'Solução']

export function IncidentsPage() {
  const data = useDemoData()
  const [filter, setFilter] = useState<IncidentFilter>('open')

  const summaries = useMemo(() => getIncidentSummaries(data), [data])
  const openSummaries = summaries.filter((s) => isIncidentOpen(s.incident))
  const highPriorityCount = openSummaries.filter((s) => s.incident.priority === 'high').length
  const visibleSummaries = summaries.filter((s) => matchesFilter(s, filter))

  return (
    <>
      <PageHeader
        title="Ocorrências"
        subtitle="Acompanhe cada solicitação, do registro à solução."
        actions={
          <ButtonLink to={paths.newIncident}>
            <Plus size={16} /> Nova ocorrência
          </ButtonLink>
        }
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold">{pluralize(openSummaries.length, 'aberta', 'abertas')}</span>
          {highPriorityCount > 0 && (
            <StatusBadge tone="danger">
              {pluralize(highPriorityCount, 'alta prioridade', 'altas prioridades')}
            </StatusBadge>
          )}
        </div>
        <SegmentedControl
          ariaLabel="Filtrar ocorrências"
          options={FILTER_OPTIONS}
          value={filter}
          onChange={setFilter}
        />
      </div>

      {visibleSummaries.length === 0 ? (
        <Card className="px-5 py-8 text-center text-sm text-muted">Nenhuma ocorrência neste filtro.</Card>
      ) : (
        <Table headers={['Ocorrência', 'Imóvel', 'Prioridade', 'Atualização', 'Status', '']}>
          {visibleSummaries.map((summary) => (
            <IncidentRow key={summary.incident.id} summary={summary} />
          ))}
        </Table>
      )}

      <Card className="mt-8 p-6">
        <h2 className="text-lg font-bold">Um histórico para cada cuidado</h2>
        <p className="mt-1 max-w-xl text-sm text-muted">
          Registre o problema, reúna os anexos e acompanhe as providências sem perder conversas ou informações.
        </p>
        <ButtonLink to={paths.newIncident} className="mt-5">
          Registrar uma ocorrência
        </ButtonLink>
        <p className="mt-4 text-xs font-bold text-brand-dark">{WORKFLOW_STEPS.join(' → ')}</p>
      </Card>
    </>
  )
}

function IncidentRow({ summary: { incident, property } }: { summary: IncidentSummary }) {
  return (
    <TableRow>
      <TableCell>
        <IncidentTitleLink incident={incident} />
      </TableCell>
      <TableCell className="text-muted">{property.name}</TableCell>
      <TableCell>
        <IncidentPriorityBadge priority={incident.priority} />
      </TableCell>
      <TableCell className="text-muted">{formatDate(incident.updatedAt)}</TableCell>
      <TableCell>
        <IncidentStatusBadge status={incident.status} />
      </TableCell>
      <TableCell className="text-right">
        <Link
          to={paths.incident(incident.id)}
          className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink"
        >
          Acompanhar <ArrowRight size={13} />
        </Link>
      </TableCell>
    </TableRow>
  )
}

function matchesFilter({ incident }: IncidentSummary, filter: IncidentFilter): boolean {
  if (filter === 'all') return true
  return filter === 'open' ? isIncidentOpen(incident) : !isIncidentOpen(incident)
}
