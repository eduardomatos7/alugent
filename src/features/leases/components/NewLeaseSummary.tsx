import { Card } from '../../../components/ui/Card'
import { DescriptionItem } from '../../../components/ui/DescriptionItem'
import { formatCurrency } from '../../../lib/format'
import type { NewLeaseForm } from '../newLeaseForm'

interface NewLeaseSummaryProps {
  form: NewLeaseForm
  propertyName: string
}

export function NewLeaseSummary({ form, propertyName }: NewLeaseSummaryProps) {
  const rent = Number(form.lease.rentAmount)

  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-bold">Sua nova locação</h2>
      <dl className="mt-4 space-y-4">
        <DescriptionItem label="Imóvel" value={propertyName || 'Na etapa 1'} />
        <DescriptionItem label="Inquilino" value={form.tenant.name || 'Na etapa 2'} />
      </dl>
      <p className="mt-5 border-t border-line pt-4 text-xl font-extrabold tracking-tight">
        {rent > 0 ? (
          `${formatCurrency(rent)} / mês`
        ) : (
          <span className="text-sm font-normal text-muted">Dados financeiros na etapa 3</span>
        )}
      </p>
      <p className="mt-3 text-[11px] text-muted">Seus dados ficam reunidos em uma única locação.</p>
    </Card>
  )
}
