import { Card } from '../../../components/ui/Card'
import type { Lease, Owner, Property, Tenant } from '../../../data/types'
import { formatCurrency, formatDateFull, formatPercent } from '../../../lib/format'

interface ContractPreviewProps {
  lease: Lease
  property: Property
  tenant: Tenant
  owner: Owner
}

export function ContractPreview({ lease, property, tenant, owner }: ContractPreviewProps) {
  const contractKind = property.type === 'commercial' ? 'comercial' : 'residencial'
  const clauses = [
    { title: 'Partes', text: `Locador: ${owner.name}. Locatário: ${tenant.name}, CPF ${tenant.cpf}.` },
    { title: 'Objeto', text: `${property.name}, ${property.address}, ${property.city}.` },
    {
      title: 'Aluguel',
      text: `${formatCurrency(lease.rentAmount)} mensais, com vencimento todo dia ${String(lease.dueDay).padStart(2, '0')}.`,
    },
    { title: 'Vigência', text: `De ${formatDateFull(lease.startDate)} a ${formatDateFull(lease.endDate)}.` },
    { title: 'Reajuste', text: `Anual, pela variação acumulada do ${lease.adjustmentIndex}.` },
    {
      title: 'Atraso',
      text: `Multa de ${formatPercent(lease.lateFeePercent, 0)} e juros de ${formatPercent(lease.monthlyInterestPercent, 0)} ao mês, proporcionais aos dias.`,
    },
  ]

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15px] font-bold">Resumo do documento</h2>
        <span className="text-[11px] text-muted">Visualização de demonstração</span>
      </div>
      <article className="mt-4 rounded-lg border border-line bg-surface px-6 py-5 font-serif text-[13px] leading-relaxed text-ink">
        <h3 className="text-center text-xs font-bold tracking-widest uppercase">Contrato de locação {contractKind}</h3>
        <ol className="mt-4 space-y-2">
          {clauses.map((clause, index) => (
            <li key={clause.title}>
              <strong>
                Cláusula {index + 1}ª · {clause.title}.
              </strong>{' '}
              {clause.text}
            </li>
          ))}
        </ol>
      </article>
    </Card>
  )
}
