import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { paths } from '../../app/routes'
import { useNavigationState } from '../../app/useNavigationState'
import { BackLink } from '../../components/ui/BackLink'
import { Card } from '../../components/ui/Card'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { findIncidentSummary } from '../../data/incidentSelectors'
import { useDemoData } from '../../data/selectors'
import { formatDate } from '../../lib/format'
import { IncidentStatusBadge } from './components/IncidentBadges'
import { IncidentFollowUp } from './components/IncidentFollowUp'
import { INCIDENT_PRIORITY } from './labels'
import type { IncidentCreatedState } from './navigationState'

export function IncidentDetailsPage() {
  const { incidentId = '' } = useParams()
  const data = useDemoData()
  const { created } = useNavigationState<IncidentCreatedState>()
  const summary = useMemo(() => findIncidentSummary(data, incidentId), [data, incidentId])

  if (!summary) return <Navigate to={paths.incidents} replace />

  const { incident, property, tenant } = summary
  const priority = INCIDENT_PRIORITY[incident.priority]

  return (
    <>
      <PageHeader
        title={incident.title}
        subtitle={`${incident.code} · ${property.name} · Aberta em ${formatDate(incident.createdAt)}`}
        actions={
          <>
            <IncidentStatusBadge status={incident.status} />
            <StatusBadge tone={priority.tone}>Prioridade {priority.label.toLowerCase()}</StatusBadge>
          </>
        }
      />
      <BackLink to={paths.incidents} label="Voltar às ocorrências" />

      {created && (
        <Notice title="Ocorrência registrada." withCheck className="mb-4">
          Acompanhe as providências por aqui e mantenha o histórico do imóvel completo.
        </Notice>
      )}

      <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card className="p-5">
          <h2 className="text-[15px] font-bold">Descrição</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">{incident.description}</p>

          {incident.photoUrls.length > 0 && (
            <>
              <h3 className="mt-6 text-[13px] font-bold">
                {incident.photoUrls.length === 1 ? 'Foto anexada' : 'Fotos anexadas'}
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {incident.photoUrls.map((url, index) => (
                  <img
                    key={`${url.slice(-24)}-${index}`}
                    src={url}
                    alt={`Foto ${index + 1} da ocorrência ${incident.code}`}
                    className="aspect-video w-full rounded-lg object-cover first:sm:col-span-2"
                  />
                ))}
              </div>
            </>
          )}

          <div className="mt-6 border-t border-line pt-4 text-xs">
            <p className="font-bold">
              Imóvel: {property.name}
              {tenant && ` · Inquilino: ${tenant.name}`}
            </p>
            <p className="mt-0.5 text-muted">
              Registrado por {data.owner.name} · {formatDate(incident.createdAt)}
            </p>
          </div>
        </Card>

        <IncidentFollowUp incident={incident} />
      </div>
    </>
  )
}
