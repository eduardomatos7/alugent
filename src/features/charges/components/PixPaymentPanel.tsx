import { CopyButton } from '../../../components/ui/CopyButton'
import { formatCurrency } from '../../../lib/format'
import { PixQrCode } from './PixQrCode'

interface PixPaymentPanelProps {
  code: string
  amount: number
  compact?: boolean
}

export function PixPaymentPanel({ code, amount, compact }: PixPaymentPanelProps) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[13px] font-bold">Pix copia e cola</p>
          <p className="text-[11px] font-bold text-brand-dark">Valor preenchido: {formatCurrency(amount)}</p>
        </div>
        <CopyButton text={code} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        {!compact && <PixQrCode code={code} />}
        <p className="flex-1 rounded-lg bg-surface p-3 font-mono text-[11px] leading-relaxed break-all text-muted">
          {code}
        </p>
      </div>

      <p className="mt-2 text-[11px] text-muted">Pix demonstrativo. Não utilize para pagamento real.</p>
    </div>
  )
}
