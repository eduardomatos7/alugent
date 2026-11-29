import { CheckCircle2, FileText } from 'lucide-react'
import { useMemo } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { paths } from '../../app/routes'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { getPropertySummaries } from '../../data/propertySelectors'
import { useDemoData } from '../../data/selectors'
import { today } from '../../lib/demoClock'
import { formatCurrency, formatDate } from '../../lib/format'
import { firstDueDate } from '../../lib/leaseSchedule'
import { pluralize } from '../../lib/text'

export function LeaseCreatedPage() {
  const { leaseId = '' } = useParams()
  const data = useDemoData()

  const view = useMemo(() => {
    const lease = data.leases.find((l) => l.id === leaseId)
    if (!lease) return undefined
    const summaries = getPropertySummaries(data, today())
    return {
      lease,
      property: data.properties.find((p) => p.id === lease.propertyId)!,
      tenant: data.tenants.find((t) => t.id === lease.tenantId)!,
      totalProperties: summaries.length,
      occupiedCount: summaries.filter((s) => s.occupancy === 'occupied').length,
    }
  }, [data, leaseId])

  if (!view) return <Navigate to={paths.properties} replace />

  const { lease, property, tenant, totalProperties, occupiedCount } = view
  const vacantCount = totalProperties - occupiedCount

  return (
    <>
      <PageHeader title="Locação cadastrada" subtitle="Tudo pronto para acompanhar seu próximo aluguel." />

      <Card className="mx-auto max-w-2xl p-6 sm:p-8">
        <StatusBadge tone="success">
          <CheckCircle2 size={12} className="mr-1" /> Cadastro concluído
        </StatusBadge>
        <h2 className="mt-4 text-2xl font-extrabold tracking-tight">Mais uma locação sob controle.</h2>
        <p className="mt-1 text-sm text-muted">{property.name} agora faz parte do seu portfólio.</p>

        <div className="mt-6 border-t border-line pt-5">
          <p className="text-base font-bold">{tenant.name}</p>
          <p className="mt-1 text-xs font-bold text-brand-dark">
            {formatCurrency(lease.rentAmount)} / mês · vencimento todo dia {String(lease.dueDay).padStart(2, '0')}
          </p>
          <p className="mt-2 text-xs text-muted">
            Contrato de {formatDate(lease.startDate)} a {formatDate(lease.endDate)}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
            <FileText size={13} /> {lease.contractFileName} · Anexado
          </p>
        </div>

        <Notice title="Próximo passo: acompanhar o primeiro aluguel" className="mt-6">
          Vencimento em {formatDate(firstDueDate(lease.startDate, lease.dueDay))}. Confirme o crédito e registre o
          recebimento.
        </Notice>

        <div className="mt-6 flex flex-wrap gap-2">
          <ButtonLink to={paths.property(property.id)}>Ver imóvel</ButtonLink>
          <ButtonLink to={paths.newLease} variant="secondary">
            Cadastrar outra locação
          </ButtonLink>
        </div>

        <p className="mt-5 text-[11px] text-muted">
          {pluralize(totalProperties, 'imóvel', 'imóveis')} · {pluralize(occupiedCount, 'ocupado', 'ocupados')} ·{' '}
          {pluralize(vacantCount, 'disponível', 'disponíveis')}
        </p>
      </Card>
    </>
  )
}
