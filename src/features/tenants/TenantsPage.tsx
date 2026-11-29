import { Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { paths } from '../../app/routes'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Form'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatCard } from '../../components/ui/StatCard'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { Table, TableCell, TableRow } from '../../components/ui/Table'
import { useDemoData } from '../../data/selectors'
import { getTenantSummaries, needsAttention, type TenantSummary } from '../../data/tenantSelectors'
import { currentMonth, today } from '../../lib/demoClock'
import { formatCurrency, formatDateNumeric } from '../../lib/format'
import { shortPropertyName } from '../../lib/names'
import { includesIgnoringCase, pluralize } from '../../lib/text'
import { TenantDetailsCard } from './components/TenantDetailsCard'
import { TENANT_PAYMENT_STATUS } from './labels'

export function TenantsPage() {
  const data = useDemoData()
  const [search, setSearch] = useState('')
  const [selectedTenantId, setSelectedTenantId] = useState<string>()

  const summaries = useMemo(() => getTenantSummaries(data, currentMonth(), today()), [data])
  const visibleSummaries = summaries.filter((summary) => matchesSearch(summary, search))
  const selected = summaries.find((s) => s.tenant.id === selectedTenantId) ?? summaries[0]

  const paidCount = summaries.filter((s) => s.paymentStatus === 'paid').length
  const overdueCount = summaries.filter((s) => s.paymentStatus === 'overdue').length
  const pendingCount = summaries.filter((s) => s.paymentStatus === 'pending').length
  const attentionCount = summaries.filter(needsAttention).length

  return (
    <>
      <PageHeader
        title="Inquilinos"
        subtitle="Pessoas, contratos e locações sempre organizados."
        actions={
          <ButtonLink to={paths.newLease}>
            <Plus size={16} /> Nova locação
          </ButtonLink>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3 md:gap-4">
        <StatCard label="Inquilinos ativos" value={summaries.length} hint="Vinculados a um imóvel" />
        <StatCard label="Pagamentos em dia" value={paidCount} hint="Neste mês" highlight />
        <StatCard
          label="Precisam de atenção"
          value={attentionCount}
          hint={`${pluralize(pendingCount, 'pendente', 'pendentes')} e ${pluralize(overdueCount, 'em atraso', 'em atraso')}`}
        />
      </div>

      <section className="mt-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[15px] font-bold">Suas locações</h2>
          <label className="relative w-full sm:w-64">
            <span className="sr-only">Buscar inquilino</span>
            <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <Input
              type="search"
              placeholder="Buscar inquilino ou imóvel"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="pl-9"
            />
          </label>
        </div>

        {visibleSummaries.length === 0 ? (
          <Card className="px-5 py-8 text-center text-sm text-muted">Nenhum inquilino encontrado.</Card>
        ) : (
          <Table headers={['Inquilino', 'Imóvel', 'Aluguel / Venc.', 'Vigência', 'Pagamento']}>
            {visibleSummaries.map((summary) => (
              <TenantRow
                key={summary.tenant.id}
                summary={summary}
                selected={summary.tenant.id === selected?.tenant.id}
                onSelect={() => setSelectedTenantId(summary.tenant.id)}
              />
            ))}
          </Table>
        )}
      </section>

      {selected && <TenantDetailsCard summary={selected} />}
    </>
  )
}

interface TenantRowProps {
  summary: TenantSummary
  selected: boolean
  onSelect: () => void
}

function TenantRow({ summary, selected, onSelect }: TenantRowProps) {
  const { tenant, property, lease, paymentStatus } = summary
  const payment = TENANT_PAYMENT_STATUS[paymentStatus]

  return (
    <TableRow selected={selected}>
      <TableCell>
        <button
          type="button"
          aria-pressed={selected}
          onClick={onSelect}
          className="text-left font-bold hover:underline"
        >
          {tenant.name}
        </button>
      </TableCell>
      <TableCell className="text-muted">{shortPropertyName(property.name)}</TableCell>
      <TableCell className="text-muted">
        {formatCurrency(lease.rentAmount)} · dia {String(lease.dueDay).padStart(2, '0')}
      </TableCell>
      <TableCell className="whitespace-nowrap text-muted">
        {formatDateNumeric(lease.startDate)} – {formatDateNumeric(lease.endDate)}
      </TableCell>
      <TableCell>
        <StatusBadge tone={payment.tone}>{payment.label}</StatusBadge>
      </TableCell>
    </TableRow>
  )
}

function matchesSearch({ tenant, property }: TenantSummary, search: string): boolean {
  const term = search.trim()
  return !term || [tenant.name, property.name, tenant.email].some((text) => includesIgnoringCase(text, term))
}
