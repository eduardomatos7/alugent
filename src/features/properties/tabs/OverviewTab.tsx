import { paths } from '../../../app/routes'
import { ButtonLink } from '../../../components/ui/Button'
import { Card, CardHeader } from '../../../components/ui/Card'
import { DescriptionItem } from '../../../components/ui/DescriptionItem'
import type { PropertyDetails } from '../../../data/propertySelectors'
import type { Lease, Property, Tenant } from '../../../data/types'
import {
  formatCurrency,
  formatDateFull,
  formatDayMonth,
  formatMonthLong,
  formatMonthYearShort,
} from '../../../lib/format'
import { ChargeStatusBadge } from '../../charges/ChargeStatusBadge'
import { PROPERTY_TYPE_LABELS } from '../labels'

export function OverviewTab({ details }: { details: PropertyDetails }) {
  const { property, lease, tenant } = details
  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
      <AboutPropertyCard property={property} />
      {lease && tenant ? <CurrentLeaseCard lease={lease} tenant={tenant} /> : <VacancyCard property={property} />}
      {lease && <FinanceAndContractCard lease={lease} details={details} />}
      <RecentActivityCard details={details} />
    </div>
  )
}

function AboutPropertyCard({ property }: { property: Property }) {
  return (
    <Card className="pb-5">
      <CardHeader title="Sobre o imóvel" />
      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 px-5 sm:grid-cols-3">
        <DescriptionItem label="Tipo" value={PROPERTY_TYPE_LABELS[property.type]} />
        <DescriptionItem label="Área" value={`${property.areaM2} m²`} />
        <DescriptionItem label="Quartos" value={property.bedrooms || '—'} />
        <DescriptionItem label="Banheiros" value={property.bathrooms} />
        <DescriptionItem label="Vagas" value={property.parkingSpots || '—'} />
        <DescriptionItem label="Identificação" value={property.building ?? property.name} />
      </dl>
    </Card>
  )
}

function CurrentLeaseCard({ lease, tenant }: { lease: Lease; tenant: Tenant }) {
  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-bold">Locação atual</h2>
      <p className="mt-4 text-base font-bold">{tenant.name}</p>
      <p className="mt-0.5 text-xs text-muted">{tenant.email}</p>
      <p className="text-xs text-muted">{tenant.phone}</p>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
        <span className="text-xs text-muted">Aluguel mensal</span>
        <span className="text-[15px] font-extrabold">{formatCurrency(lease.rentAmount)}</span>
      </div>
      <p className="mt-1 text-[11px] text-muted">Vencimento todo dia {String(lease.dueDay).padStart(2, '0')}</p>
    </Card>
  )
}

function VacancyCard({ property }: { property: Property }) {
  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-bold">Imóvel disponível</h2>
      <p className="mt-1 text-xs text-muted">Sem locação ativa no momento.</p>
      <p className="mt-4 text-xs text-muted">Aluguel anunciado</p>
      <p className="text-xl font-extrabold">{formatCurrency(property.listedRent)}</p>
      <ButtonLink to={paths.newLeaseFor(property.id)} className="mt-4">
        Cadastrar locação
      </ButtonLink>
    </Card>
  )
}

function FinanceAndContractCard({ lease, details }: { lease: Lease; details: PropertyDetails }) {
  const { currentCharge } = details
  const nextAdjustmentDate = details.contract?.nextAdjustmentDate

  return (
    <Card className="grid gap-6 p-5 sm:grid-cols-2">
      <div>
        <h2 className="text-[15px] font-bold">Financeiro e contrato</h2>
        {currentCharge && (
          <>
            <p className="mt-3 text-xs text-muted">{formatMonthLong(currentCharge.charge.referenceMonth)}</p>
            <p className="text-2xl font-extrabold tracking-tight">{formatCurrency(currentCharge.charge.amount)}</p>
            <div className="mt-1">
              <ChargeStatusBadge status={currentCharge.status} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <ButtonLink to={paths.charge(currentCharge.charge.id)} size="sm">
                Ver cobrança
              </ButtonLink>
              {currentCharge.status !== 'paid' && (
                <ButtonLink to={paths.chargeReminder(currentCharge.charge.id)} variant="secondary" size="sm">
                  Enviar lembrete
                </ButtonLink>
              )}
            </div>
          </>
        )}
      </div>
      <div className="space-y-1 text-xs sm:border-l sm:border-line sm:pl-6">
        <p className="font-bold text-brand-dark">Contrato vigente</p>
        <p className="text-muted">
          {formatDateFull(lease.startDate)} a {formatDateFull(lease.endDate)}
        </p>
        <p className="text-muted">Reajuste anual pelo {lease.adjustmentIndex}</p>
        {nextAdjustmentDate && (
          <p className="text-muted">Próximo reajuste: {formatMonthYearShort(nextAdjustmentDate)}</p>
        )}
      </div>
    </Card>
  )
}

function RecentActivityCard({ details: { recentActivity } }: { details: PropertyDetails }) {
  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-bold">Últimas atividades</h2>
      {recentActivity.length === 0 ? (
        <p className="mt-3 text-xs text-muted">Nenhuma atividade registrada.</p>
      ) : (
        <ol className="mt-2">
          {recentActivity.map((activity) => (
            <li key={activity.id} className="border-b border-line py-3 text-xs last:border-0">
              <p className="font-bold">
                {formatDayMonth(activity.date)} · {activity.title}
              </p>
              <p className="mt-0.5 text-muted">{activity.description}</p>
            </li>
          ))}
        </ol>
      )}
    </Card>
  )
}
