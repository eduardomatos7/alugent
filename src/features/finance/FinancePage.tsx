import { ArrowRight, ChevronDown, Plus } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { paths } from '../../app/routes'
import { useNavigationState } from '../../app/useNavigationState'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatCard } from '../../components/ui/StatCard'
import { Table, TableCell, TableRow } from '../../components/ui/Table'
import { getMonthCharges, getMonthSummary, useDemoData, type ChargeDetails } from '../../data/selectors'
import { currentMonth, today } from '../../lib/demoClock'
import { formatCurrency, formatCurrencyShort, formatDate, formatDayMonth, formatMonthLong } from '../../lib/format'
import { firstName, shortPropertyName } from '../../lib/names'
import { ChargeStatusBadge } from '../charges/ChargeStatusBadge'
import type { PaymentRegisteredState } from '../charges/navigationState'

export function FinancePage() {
  const data = useDemoData()
  const { registeredTenantName, registeredPaidAt } = useNavigationState<PaymentRegisteredState>()
  const month = currentMonth()

  const view = useMemo(() => {
    const charges = getMonthCharges(data, month, today())
    const monthExpenses = data.expenses.filter((expense) => expense.date.startsWith(month))
    return {
      summary: getMonthSummary(data, month),
      charges,
      paidCount: charges.filter((c) => c.status === 'paid').length,
      expenses: monthExpenses.map((expense) => ({
        ...expense,
        propertyName: data.properties.find((p) => p.id === expense.propertyId)?.name ?? '',
      })),
    }
  }, [data, month])

  const { summary } = view

  return (
    <>
      <PageHeader
        title="Financeiro"
        subtitle="Acompanhe seus aluguéis e registre os recebimentos."
        actions={
          <ButtonLink to={paths.newExpense} variant="secondary">
            <Plus size={16} /> Registrar despesa
          </ButtonLink>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <StatCard
          label="Previsto no mês"
          value={formatCurrencyShort(summary.expected)}
          hint={`${view.charges.length} aluguéis`}
        />
        <StatCard
          label="Recebido"
          value={formatCurrencyShort(summary.received)}
          hint={`${view.paidCount} pagamentos registrados`}
          highlight
        />
        <StatCard
          label="Pendente e atrasado"
          value={formatCurrencyShort(summary.open)}
          hint={`${summary.openCount} ${summary.openCount === 1 ? 'pagamento pendente' : 'pagamentos pendentes'}`}
        />
        <StatCard
          label="Despesas"
          value={formatCurrencyShort(summary.expenses)}
          hint={`Saldo líquido: ${formatCurrencyShort(summary.received - summary.expenses)}`}
        />
      </div>

      {registeredTenantName && registeredPaidAt && (
        <Notice title="Recebimento registrado com sucesso." withCheck className="mt-4">
          O aluguel de {firstName(registeredTenantName)} foi marcado como recebido em {formatDate(registeredPaidAt)}.
        </Notice>
      )}

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[15px] font-bold">Movimentações</h2>
          <span className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-bold">
            {formatMonthLong(month)} <ChevronDown size={14} />
          </span>
        </div>
        <Table headers={['Inquilino / Imóvel', 'Vencimento', 'Valor', 'Situação', 'Ação']}>
          {view.charges.map((details) => (
            <MovementRow key={details.charge.id} details={details} />
          ))}
        </Table>
      </section>

      <Card className="mt-4 px-5 py-4">
        <h2 className="text-[13px] font-bold">Despesas do mês</h2>
        {view.expenses.length === 0 ? (
          <p className="mt-2 text-xs text-muted">Nenhuma despesa registrada neste mês.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-x-10 gap-y-1 text-xs text-muted">
            {view.expenses.map((expense) => (
              <li key={expense.id}>
                {shortPropertyName(expense.propertyName)} · {expense.description}: {formatCurrency(expense.amount)}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}

function MovementRow({ details }: { details: ChargeDetails }) {
  const { charge, status, tenant, property } = details
  return (
    <TableRow>
      <TableCell className="font-bold">
        {tenant.name} · {shortPropertyName(property.name)}
      </TableCell>
      <TableCell className="text-muted">{formatDate(charge.dueDate)}</TableCell>
      <TableCell className="text-muted">{formatCurrency(charge.receivedAmount ?? charge.amount)}</TableCell>
      <TableCell>
        <ChargeStatusBadge status={status} />
      </TableCell>
      <TableCell>
        {status === 'paid' ? (
          <span className="text-xs text-muted">Manual · {formatDayMonth(charge.paidAt!)}</span>
        ) : (
          <Link
            to={paths.charge(charge.id)}
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-dark hover:underline"
          >
            Ver cobrança <ArrowRight size={13} />
          </Link>
        )}
      </TableCell>
    </TableRow>
  )
}
