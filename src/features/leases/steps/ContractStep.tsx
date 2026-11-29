import { FileText, Upload } from 'lucide-react'
import { useRef, type ChangeEvent } from 'react'
import { Button } from '../../../components/ui/Button'
import { DescriptionItem } from '../../../components/ui/DescriptionItem'
import { StatusBadge } from '../../../components/ui/StatusBadge'
import { formatCurrency, formatDateFull } from '../../../lib/format'
import { DEMO_CONTRACT } from '../newLeaseForm'
import type { StepProps } from './stepProps'

const BYTES_PER_MEGABYTE = 1024 * 1024

interface ContractStepProps extends StepProps {
  propertyName: string
}

export function ContractStep({ form, errors, onChange, propertyName }: ContractStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { contract, tenant, lease } = form

  function handleFileSelected(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const sizeInMegabytes = (file.size / BYTES_PER_MEGABYTE).toLocaleString('pt-BR', { maximumFractionDigits: 1 })
    onChange({ ...form, contract: { fileName: file.name, sizeLabel: `${sizeInMegabytes} MB` } })
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-1.5 text-xs font-bold">Contrato de locação *</p>
        {contract ? (
          <div className="flex items-center gap-3 rounded-lg border border-line p-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
              <FileText size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-bold">{contract.fileName}</p>
              <p className="text-[11px] text-muted">{contract.sizeLabel}</p>
            </div>
            <StatusBadge tone="success">Anexado</StatusBadge>
            <Button variant="ghost" onClick={() => onChange({ ...form, contract: null })}>
              Remover
            </Button>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-line bg-surface p-4">
            <p className="text-xs text-muted">Anexe o PDF assinado para manter o contrato junto da locação.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
                <Upload size={14} /> Enviar contrato
              </Button>
              <Button variant="secondary" size="sm" onClick={() => onChange({ ...form, contract: DEMO_CONTRACT })}>
                + Usar contrato de exemplo
              </Button>
            </div>
            <input ref={fileInputRef} type="file" accept="application/pdf" hidden onChange={handleFileSelected} />
          </div>
        )}
        {errors.contract && (
          <p role="alert" className="mt-1 text-[11px] text-danger">
            {errors.contract}
          </p>
        )}
      </div>

      <div className="border-t border-line pt-5">
        <h3 className="text-[13px] font-bold">Revise antes de concluir</h3>
        <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4">
          <DescriptionItem label="Imóvel" value={propertyName} />
          <DescriptionItem label="Inquilino" value={tenant.name} />
          <DescriptionItem
            label="Aluguel e vencimento"
            value={`${formatCurrency(Number(lease.rentAmount))} · todo dia ${lease.dueDay.padStart(2, '0')}`}
          />
          <DescriptionItem
            label="Vigência"
            value={`${formatDateFull(lease.startDate)} a ${formatDateFull(lease.endDate)}`}
          />
        </dl>
      </div>
    </div>
  )
}
