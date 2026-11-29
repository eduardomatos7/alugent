import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { paths } from '../../app/routes'
import { BackLink } from '../../components/ui/BackLink'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { PageHeader } from '../../components/ui/PageHeader'
import { findContractSummary } from '../../data/contractSelectors'
import { useDemoData } from '../../data/selectors'
import { daysBetween } from '../../lib/dates'
import { today } from '../../lib/demoClock'
import { formatDate } from '../../lib/format'
import { pluralize } from '../../lib/text'
import { ContractDocumentCard } from './components/ContractDocumentCard'
import { ContractPreview } from './components/ContractPreview'
import { ContractTermsCard } from './components/ContractTermsCard'
import { CONTRACT_STATUS } from './labels'

export function ContractDetailsPage() {
  const { leaseId = '' } = useParams()
  const data = useDemoData()
  const contract = useMemo(() => findContractSummary(data, leaseId, today()), [data, leaseId])

  if (!contract) return <Navigate to={paths.contracts} replace />

  const { lease, property, tenant, nextAdjustmentDate, status } = contract
  const statusBadge = CONTRACT_STATUS[status]
  const milestones = [
    { label: 'Início da locação', date: lease.startDate },
    { label: 'Próximo reajuste', date: nextAdjustmentDate },
    { label: 'Término do contrato', date: lease.endDate },
  ]

  return (
    <>
      <PageHeader
        title={lease.contractFileName}
        subtitle={`${property.name} · ${tenant.name}`}
        actions={<StatusBadge tone={statusBadge.tone}>{statusBadge.label}</StatusBadge>}
      />
      <BackLink to={paths.contracts} label="Voltar aos contratos" />

      <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4">
          <ContractTermsCard lease={lease} tenant={tenant} nextAdjustmentDate={nextAdjustmentDate} status={status} />
          <ContractPreview lease={lease} property={property} tenant={tenant} owner={data.owner} />
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="text-[15px] font-bold">Prazos do contrato</h2>
            <ol className="mt-4 border-l-2 border-brand-soft pl-4">
              {milestones.map((milestone) => (
                <MilestoneItem key={milestone.label} {...milestone} />
              ))}
            </ol>
            <div className="mt-5 flex flex-wrap gap-2">
              <ButtonLink to={paths.property(property.id)} size="sm">
                Ver imóvel
              </ButtonLink>
              <ButtonLink to={`${paths.property(property.id)}?aba=financeiro`} variant="secondary" size="sm">
                Ver aluguéis
              </ButtonLink>
            </div>
          </Card>
          <ContractDocumentCard lease={lease} />
        </div>
      </div>
    </>
  )
}

function MilestoneItem({ label, date }: { label: string; date: string }) {
  const daysLeft = daysBetween(today(), date)
  const relative = daysLeft > 0 ? `em ${pluralize(daysLeft, 'dia', 'dias')}` : 'concluído'

  return (
    <li className="relative pb-4 last:pb-0">
      <span className="absolute top-1 -left-[21px] size-2.5 rounded-full bg-brand" />
      <p className="text-[13px] font-bold">{label}</p>
      <p className="text-xs text-muted">
        {formatDate(date)} · {relative}
      </p>
    </li>
  )
}
