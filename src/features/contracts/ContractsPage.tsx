import { FileText, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { paths } from '../../app/routes'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { Table, TableCell, TableRow } from '../../components/ui/Table'
import { getContractSummaries, type ContractSummary } from '../../data/contractSelectors'
import { useDemoData } from '../../data/selectors'
import { today } from '../../lib/demoClock'
import { formatDate, formatDateFull, formatDateNumeric, formatMonthYearShort } from '../../lib/format'
import { shortPropertyName } from '../../lib/names'
import { CONTRACT_STATUS } from './labels'

export function ContractsPage() {
  const data = useDemoData()
  const [selectedLeaseId, setSelectedLeaseId] = useState<string>()

  const contracts = useMemo(() => getContractSummaries(data, today()), [data])
  const upcomingAdjustment = contracts.find((c) => c.status === 'adjustment_soon')
  const selected = contracts.find((c) => c.lease.id === selectedLeaseId) ?? contracts[0]

  return (
    <>
      <PageHeader
        title="Contratos e documentos"
        subtitle="Documentos seguros e prazos que não passam despercebidos."
        actions={
          <ButtonLink to={paths.newLease}>
            <Plus size={16} /> Nova locação
          </ButtonLink>
        }
      />

      {upcomingAdjustment && (
        <Notice
          title="Um reajuste se aproxima"
          className="mb-6"
          action={
            <ButtonLink to={paths.adjustments} variant="secondary" size="sm">
              Ver prazos e reajustes
            </ButtonLink>
          }
        >
          {upcomingAdjustment.property.name} · reajuste anual em {formatDate(upcomingAdjustment.nextAdjustmentDate)} ·
          índice {upcomingAdjustment.lease.adjustmentIndex}
        </Notice>
      )}

      <section>
        <h2 className="mb-3 text-[15px] font-bold">Todos os documentos</h2>
        <Table headers={['Documento', 'Imóvel / Inquilino', 'Vigência', 'Reajuste', 'Situação']}>
          {contracts.map((contract) => (
            <ContractRow
              key={contract.lease.id}
              contract={contract}
              selected={contract.lease.id === selected?.lease.id}
              onSelect={() => setSelectedLeaseId(contract.lease.id)}
            />
          ))}
        </Table>
      </section>

      {selected && <SelectedContractCard contract={selected} />}
    </>
  )
}

interface ContractRowProps {
  contract: ContractSummary
  selected: boolean
  onSelect: () => void
}

function ContractRow({ contract, selected, onSelect }: ContractRowProps) {
  const { lease, property, tenant, nextAdjustmentDate, status } = contract
  const statusBadge = CONTRACT_STATUS[status]

  return (
    <TableRow selected={selected}>
      <TableCell>
        <button
          type="button"
          aria-pressed={selected}
          onClick={onSelect}
          className="text-left font-bold hover:underline"
        >
          {lease.contractFileName}
        </button>
      </TableCell>
      <TableCell className="text-muted">
        <span className="block whitespace-nowrap text-ink">{shortPropertyName(property.name)}</span>
        <span className="block text-[11px]">{tenant.name}</span>
      </TableCell>
      <TableCell className="whitespace-nowrap text-muted">
        {formatDateNumeric(lease.startDate)} – {formatDateNumeric(lease.endDate)}
      </TableCell>
      <TableCell className="whitespace-nowrap text-muted">
        {lease.adjustmentIndex} · {formatMonthYearShort(nextAdjustmentDate)}
      </TableCell>
      <TableCell>
        <StatusBadge tone={statusBadge.tone}>{statusBadge.label}</StatusBadge>
      </TableCell>
    </TableRow>
  )
}

function SelectedContractCard({ contract: { lease, property, tenant } }: { contract: ContractSummary }) {
  return (
    <Card className="mt-4 flex flex-wrap items-center justify-between gap-4 p-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-dark">
          <FileText size={20} />
        </span>
        <div className="min-w-0">
          <h2 className="truncate text-[15px] font-bold">{lease.contractFileName}</h2>
          <p className="text-xs text-muted">
            {property.name} / {tenant.name}
          </p>
          <p className="text-[11px] text-muted">PDF · Anexado em {formatDateFull(lease.startDate)}</p>
        </div>
      </div>
      <ButtonLink to={paths.contract(lease.id)} variant="secondary">
        Consultar contrato
      </ButtonLink>
      <p className="w-full text-[11px] text-muted">
        Contrato e documentos associados à locação. Sem assinatura eletrônica própria.
      </p>
    </Card>
  )
}
