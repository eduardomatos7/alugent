import { Card } from '../../../components/ui/Card'
import { DescriptionItem } from '../../../components/ui/DescriptionItem'
import { StatusBadge } from '../../../components/ui/StatusBadge'
import type { ContractStatus } from '../../../data/contractSelectors'
import type { Lease, Tenant } from '../../../data/types'
import { formatCurrency, formatDateFull, formatMonthYearShort, formatPercent } from '../../../lib/format'
import { CONTRACT_STATUS } from '../labels'

interface ContractTermsCardProps {
  lease: Lease
  tenant: Tenant
  nextAdjustmentDate?: string
  status: ContractStatus
}

export function ContractTermsCard({ lease, tenant, nextAdjustmentDate, status }: ContractTermsCardProps) {
  const statusBadge = CONTRACT_STATUS[status]

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[15px] font-bold">Condições do contrato</h2>
        <StatusBadge tone={statusBadge.tone}>{statusBadge.label}</StatusBadge>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
        <DescriptionItem label="Inquilino" value={tenant.name} />
        <DescriptionItem label="Aluguel" value={formatCurrency(lease.rentAmount)} />
        <DescriptionItem label="Vencimento" value={`Todo dia ${String(lease.dueDay).padStart(2, '0')}`} />
        <DescriptionItem label="Início" value={formatDateFull(lease.startDate)} />
        <DescriptionItem label="Término" value={formatDateFull(lease.endDate)} />
        <DescriptionItem label="Índice de reajuste" value={lease.adjustmentIndex} />
        <DescriptionItem label="Multa por atraso" value={formatPercent(lease.lateFeePercent, 0)} />
        <DescriptionItem label="Juros ao mês" value={formatPercent(lease.monthlyInterestPercent, 0)} />
        {nextAdjustmentDate && (
          <DescriptionItem label="Próximo reajuste" value={formatMonthYearShort(nextAdjustmentDate)} />
        )}
      </dl>
    </Card>
  )
}
