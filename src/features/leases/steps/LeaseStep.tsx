import { Field, Input, Select } from '../../../components/ui/Form'
import { Notice } from '../../../components/ui/Notice'
import type { AdjustmentIndex } from '../../../data/types'
import { formatCurrency, formatDate, formatMonthYearShort } from '../../../lib/format'
import { addYears, firstDueDate } from '../../../lib/leaseSchedule'
import type { LeaseFields } from '../newLeaseForm'
import type { StepProps } from './stepProps'

const ADJUSTMENT_INDICES: AdjustmentIndex[] = ['IPCA', 'IGP-M']

export function LeaseStep({ form, errors, onChange }: StepProps) {
  const { lease } = form
  const rent = Number(lease.rentAmount)
  const dueDay = Number(lease.dueDay)
  const canPreviewSchedule = rent > 0 && dueDay >= 1 && dueDay <= 31 && lease.startDate !== ''

  function updateLease(changes: Partial<LeaseFields>) {
    onChange({ ...form, lease: { ...lease, ...changes } })
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Aluguel mensal (R$) *" htmlFor="rentAmount" error={errors['lease.rentAmount']}>
          <Input
            id="rentAmount"
            type="number"
            min="1"
            step="0.01"
            value={lease.rentAmount}
            onChange={(event) => updateLease({ rentAmount: event.target.value })}
          />
        </Field>
        <Field label="Dia de vencimento *" htmlFor="dueDay" error={errors['lease.dueDay']}>
          <Input
            id="dueDay"
            type="number"
            min="1"
            max="31"
            value={lease.dueDay}
            onChange={(event) => updateLease({ dueDay: event.target.value })}
          />
        </Field>
        <Field label="Início da locação *" htmlFor="startDate" error={errors['lease.startDate']}>
          <Input
            id="startDate"
            type="date"
            value={lease.startDate}
            onChange={(event) => updateLease({ startDate: event.target.value })}
          />
        </Field>
        <Field label="Término da locação *" htmlFor="endDate" error={errors['lease.endDate']}>
          <Input
            id="endDate"
            type="date"
            min={lease.startDate}
            value={lease.endDate}
            onChange={(event) => updateLease({ endDate: event.target.value })}
          />
        </Field>
        <Field label="Índice de reajuste" htmlFor="adjustmentIndex">
          <Select
            id="adjustmentIndex"
            value={lease.adjustmentIndex}
            onChange={(event) => updateLease({ adjustmentIndex: event.target.value as AdjustmentIndex })}
          >
            {ADJUSTMENT_INDICES.map((index) => (
              <option key={index} value={index}>
                {index}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Periodicidade" htmlFor="periodicity">
          <Input id="periodicity" value="Anual" readOnly />
        </Field>
      </div>

      {canPreviewSchedule && (
        <Notice
          title={`Primeiro vencimento: ${formatDate(firstDueDate(lease.startDate, dueDay))} · ${formatCurrency(rent)}`}
        >
          Próximo reajuste em {formatMonthYearShort(addYears(lease.startDate, 1))} pelo {lease.adjustmentIndex}.
          Recebimentos são registrados manualmente.
        </Notice>
      )}
    </div>
  )
}
