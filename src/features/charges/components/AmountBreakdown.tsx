import type { AmountDue } from '../../../lib/lateCharges'
import { formatCurrency } from '../../../lib/format'

export function AmountBreakdown({ amountDue }: { amountDue: AmountDue }) {
  const lines = [
    { label: 'Aluguel', value: amountDue.rent },
    { label: 'Multa por atraso', value: amountDue.lateFee },
    { label: 'Juros proporcionais', value: amountDue.interest },
  ]

  return (
    <dl className="rounded-lg bg-surface px-4 py-3 text-xs">
      {lines.map((line) => (
        <div key={line.label} className="flex justify-between py-1 text-muted">
          <dt>{line.label}</dt>
          <dd>{formatCurrency(line.value)}</dd>
        </div>
      ))}
      <div className="mt-1 flex justify-between border-t border-line pt-2 text-[13px] font-bold">
        <dt>Valor atualizado</dt>
        <dd>{formatCurrency(amountDue.total)}</dd>
      </div>
    </dl>
  )
}
