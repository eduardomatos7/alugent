import { FileText } from 'lucide-react'
import { paths } from '../../../app/routes'
import { ButtonLink } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { DescriptionItem } from '../../../components/ui/DescriptionItem'
import { StatusBadge } from '../../../components/ui/StatusBadge'
import type { PropertyDetails } from '../../../data/propertySelectors'
import { formatCurrency, formatDateFull, formatMonthYearShort, formatPercent } from '../../../lib/format'

export function ContractTab({
  details: { property, lease, tenant, nextAdjustmentDate },
}: {
  details: PropertyDetails
}) {
  if (!lease || !tenant) {
    return (
      <Card className="flex flex-col items-start p-6">
        <h2 className="text-[15px] font-bold">Sem contrato ativo</h2>
        <p className="mt-1 text-xs text-muted">Cadastre uma locação para associar o contrato a este imóvel.</p>
        <ButtonLink to={paths.newLeaseFor(property.id)} className="mt-4">
          Cadastrar locação
        </ButtonLink>
      </Card>
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[15px] font-bold">Condições do contrato</h2>
          <StatusBadge tone="success">Vigente</StatusBadge>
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

      <Card className="p-5">
        <h2 className="text-[15px] font-bold">Documentos</h2>
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-line p-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
            <FileText size={18} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold">{lease.contractFileName}</p>
            <p className="text-[11px] text-muted">Anexado em {formatDateFull(lease.startDate)}</p>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-muted">
          O Alugent organiza os documentos, mas não substitui a análise jurídica do contrato.
        </p>
      </Card>
    </div>
  )
}
