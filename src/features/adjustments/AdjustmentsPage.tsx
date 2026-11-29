import { useMemo, useState } from 'react'
import { Card, CardHeader } from '../../components/ui/Card'
import { LEASE_END_ALERT_WINDOW_DAYS } from '../../data/contractSelectors'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { Table, TableCell, TableRow } from '../../components/ui/Table'
import {
  getLeasesByEndDate,
  getOpenCharges,
  getUpcomingAdjustments,
  useDemoData,
  type UpcomingAdjustment,
  type UpcomingLeaseEnd,
} from '../../data/selectors'
import type { DemoData, RentAdjustment } from '../../data/types'
import { currentMonth, today } from '../../lib/demoClock'
import { formatCurrency, formatDate, formatDayMonthLong, formatPercent } from '../../lib/format'
import { shortPropertyName } from '../../lib/names'
import {
  ADJUSTMENT_ALERT_WINDOW_DAYS,
  calculateAdjustedRent,
  DEMO_ACCUMULATED_INDEX_PERCENT,
} from '../../lib/rentAdjustment'
import { AdjustmentSimulationCard } from './components/AdjustmentSimulationCard'

export function AdjustmentsPage() {
  const data = useDemoData()
  const [lastApplied, setLastApplied] = useState<RentAdjustment>()

  const view = useMemo(() => {
    const adjustments = getUpcomingAdjustments(data, today())
    const leaseEnds = getLeasesByEndDate(data, today())
    return {
      adjustments,
      dueSoon: adjustments.filter((a) => a.daysLeft <= ADJUSTMENT_ALERT_WINDOW_DAYS),
      nextRentDue: getOpenCharges(data, currentMonth(), today()).find((c) => c.status === 'pending'),
      endingSoon: leaseEnds.filter((l) => l.daysLeft <= LEASE_END_ALERT_WINDOW_DAYS),
      nextLeaseEnd: leaseEnds[0],
    }
  }, [data])

  return (
    <>
      <PageHeader title="Reajustes e vencimentos" subtitle="Antecipe prazos e planeje os próximos reajustes." />

      {view.nextRentDue && (
        <Notice title={`Seu próximo prazo: ${formatDayMonthLong(view.nextRentDue.charge.dueDate)}`} className="mb-6">
          Aluguel do imóvel {view.nextRentDue.property.name} · {view.nextRentDue.tenant.name} ·{' '}
          {formatCurrency(view.nextRentDue.charge.amount)}
        </Notice>
      )}

      {lastApplied && <AppliedAdjustmentNotice data={data} adjustment={lastApplied} />}

      <section>
        <h2 className="mb-3 text-[15px] font-bold">Reajustes contratuais</h2>
        <Table headers={['Imóvel / Inquilino', 'Data', 'Índice', 'Valor atual', 'Novo valor']}>
          {view.adjustments.map((adjustment) => (
            <AdjustmentRow
              key={adjustment.lease.id}
              adjustment={adjustment}
              isDueSoon={adjustment.daysLeft <= ADJUSTMENT_ALERT_WINDOW_DAYS}
            />
          ))}
        </Table>
      </section>

      {view.dueSoon.length > 0 && (
        <section className="mt-8 space-y-4">
          <h2 className="text-[15px] font-bold">Simular e aplicar</h2>
          {view.dueSoon.map((adjustment) => (
            <AdjustmentSimulationCard key={adjustment.lease.id} adjustment={adjustment} onApplied={setLastApplied} />
          ))}
          <p className="text-[11px] font-bold text-brand-dark">Nenhum valor é alterado sem a sua confirmação.</p>
        </section>
      )}

      <LeaseEndsCard endingSoon={view.endingSoon} nextLeaseEnd={view.nextLeaseEnd} />
    </>
  )
}

function AdjustmentRow({ adjustment, isDueSoon }: { adjustment: UpcomingAdjustment; isDueSoon: boolean }) {
  const { lease, property, tenant, date } = adjustment
  const demoIndex = DEMO_ACCUMULATED_INDEX_PERCENT[lease.adjustmentIndex]

  return (
    <TableRow>
      <TableCell className="font-bold">
        {shortPropertyName(property.name)} · {tenant.name}
      </TableCell>
      <TableCell className="text-muted">{formatDate(date)}</TableCell>
      <TableCell className="text-muted">
        {lease.adjustmentIndex}
        {isDueSoon && ` · ${formatPercent(demoIndex, 2)}`}
      </TableCell>
      <TableCell className="text-muted">{formatCurrency(lease.rentAmount)}</TableCell>
      <TableCell>
        {isDueSoon ? (
          <StatusBadge tone="warning">{formatCurrency(calculateAdjustedRent(lease.rentAmount, demoIndex))}</StatusBadge>
        ) : (
          <span className="text-xs text-muted">A calcular</span>
        )}
      </TableCell>
    </TableRow>
  )
}

function AppliedAdjustmentNotice({ data, adjustment }: { data: DemoData; adjustment: RentAdjustment }) {
  const lease = data.leases.find((l) => l.id === adjustment.leaseId)
  const property = data.properties.find((p) => p.id === lease?.propertyId)
  return (
    <Notice title="Reajuste aplicado com sucesso." withCheck className="mb-6">
      {property?.name}: {formatCurrency(adjustment.previousRent)} para {formatCurrency(adjustment.newRent)} a partir de{' '}
      {formatDate(adjustment.effectiveDate)} ({adjustment.index} de {formatPercent(adjustment.indexPercent, 2)}).
    </Notice>
  )
}

interface LeaseEndsCardProps {
  endingSoon: UpcomingLeaseEnd[]
  nextLeaseEnd?: UpcomingLeaseEnd
}

function LeaseEndsCard({ endingSoon, nextLeaseEnd }: LeaseEndsCardProps) {
  return (
    <Card className="mt-8 pb-5">
      <CardHeader title="Contratos próximos do término" />
      <div className="mt-2 px-5 text-xs text-muted">
        {endingSoon.length === 0 ? (
          <>
            <p>Nenhum contrato vence nos próximos {LEASE_END_ALERT_WINDOW_DAYS} dias.</p>
            {nextLeaseEnd && (
              <p className="mt-1">
                Próximo término: {nextLeaseEnd.property.name} · {formatDate(nextLeaseEnd.lease.endDate)}
              </p>
            )}
          </>
        ) : (
          <ul>
            {endingSoon.map(({ lease, property, tenant, daysLeft }) => (
              <li key={lease.id} className="border-b border-line py-2 last:border-0">
                <span className="font-bold text-ink">{property.name}</span> · {tenant.name} · termina em{' '}
                {formatDate(lease.endDate)} ({daysLeft} dias)
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  )
}
