import { useState } from 'react'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Field, Input } from '../../../components/ui/Form'
import type { UpcomingAdjustment } from '../../../data/selectors'
import type { RentAdjustment } from '../../../data/types'
import { useDemoStore } from '../../../data/store'
import { formatCurrency, formatDate, formatPercent } from '../../../lib/format'
import { adjustmentFactor, calculateAdjustedRent, DEMO_ACCUMULATED_INDEX_PERCENT } from '../../../lib/rentAdjustment'

const MAX_INDEX_PERCENT = 50

interface AdjustmentSimulationCardProps {
  adjustment: UpcomingAdjustment
  onApplied: (adjustment: RentAdjustment) => void
}

export function AdjustmentSimulationCard({ adjustment, onApplied }: AdjustmentSimulationCardProps) {
  const { lease, property, tenant, date } = adjustment
  const applyRentAdjustment = useDemoStore((s) => s.applyRentAdjustment)
  const [indexInput, setIndexInput] = useState(String(DEMO_ACCUMULATED_INDEX_PERCENT[lease.adjustmentIndex]))
  const [confirming, setConfirming] = useState(false)

  const indexPercent = Number(indexInput)
  const isValidIndex = indexInput !== '' && indexPercent >= 0 && indexPercent <= MAX_INDEX_PERCENT
  const newRent = isValidIndex ? calculateAdjustedRent(lease.rentAmount, indexPercent) : lease.rentAmount
  const factor = adjustmentFactor(indexPercent).toLocaleString('pt-BR', { maximumFractionDigits: 4 })

  function apply() {
    const applied = applyRentAdjustment({ leaseId: lease.id, indexPercent, effectiveDate: date })
    if (applied) onApplied(applied)
  }

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-[15px] font-bold">
            {property.name} · {tenant.name}
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            Reajuste anual pelo {lease.adjustmentIndex} em {formatDate(date)}
          </p>
        </div>
        <p className="text-right text-xs text-muted">
          Novo aluguel
          <span className="block text-xl font-extrabold text-ink">{formatCurrency(newRent)}</span>
        </p>
      </div>

      <div className="mt-5 grid items-end gap-4 sm:grid-cols-[180px_1fr]">
        <Field label={`${lease.adjustmentIndex} acumulado em 12 meses (%)`} htmlFor={`index-${lease.id}`}>
          <Input
            id={`index-${lease.id}`}
            type="number"
            min="0"
            max={MAX_INDEX_PERCENT}
            step="0.01"
            value={indexInput}
            onChange={(event) => {
              setIndexInput(event.target.value)
              setConfirming(false)
            }}
          />
        </Field>
        <p className="rounded-lg bg-surface px-4 py-3 text-xs text-muted">
          {formatCurrency(lease.rentAmount)} × {factor} ={' '}
          <strong className="text-ink">{formatCurrency(newRent)}</strong>
        </p>
      </div>

      <p className="mt-3 text-[11px] text-muted">
        Índice de {formatPercent(DEMO_ACCUMULATED_INDEX_PERCENT[lease.adjustmentIndex], 2)} usado como exemplo na
        demonstração. Confirme o índice previsto no contrato antes de aplicar.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {confirming ? (
          <>
            <Button onClick={apply} disabled={!isValidIndex}>
              Confirmar reajuste para {formatCurrency(newRent)}
            </Button>
            <Button variant="secondary" onClick={() => setConfirming(false)}>
              Cancelar
            </Button>
          </>
        ) : (
          <Button onClick={() => setConfirming(true)} disabled={!isValidIndex}>
            Aplicar reajuste
          </Button>
        )}
      </div>
    </Card>
  )
}
