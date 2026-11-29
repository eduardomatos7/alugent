import { FileText } from 'lucide-react'
import type { ReactNode } from 'react'
import { Card } from '../../../components/ui/Card'
import type { Lease } from '../../../data/types'
import { formatDateFull } from '../../../lib/format'

interface ContractDocumentCardProps {
  lease: Lease
  action?: ReactNode
}

export function ContractDocumentCard({ lease, action }: ContractDocumentCardProps) {
  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-bold">Documentos</h2>
      <div className="mt-4 flex items-center gap-3 rounded-lg border border-line p-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
          <FileText size={18} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-bold">{lease.contractFileName}</p>
          <p className="text-[11px] text-muted">PDF · Anexado em {formatDateFull(lease.startDate)}</p>
        </div>
      </div>
      {action && <div className="mt-4">{action}</div>}
      <p className="mt-3 text-[11px] text-muted">
        O Alugent organiza os documentos, mas não substitui a análise jurídica do contrato.
      </p>
    </Card>
  )
}
