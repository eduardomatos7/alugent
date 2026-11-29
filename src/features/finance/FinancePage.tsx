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
import { StatusBadge } from '../../components/ui/StatusBadge'
import { Table, TableCell, TableRow } from '../../components/ui/Table'
import { getMonthCharges, getMonthSummary, useDemoData, type ChargeDetails } from '../../data/selectors'
import { currentMonth, today } from '../../lib/demoClock'
import { formatCurrency, formatCurrencyShort, formatDate, formatDayMonth, formatMonthLong } from '../../lib/format'
import { firstName, shortPropertyName } from '../../lib/names'
import { ChargeStatusBadge } from '../charges/ChargeStatusBadge'
import type { PaymentRegisteredState } from '../charges/navigationState'
import { EXPENSE_CATEGORY_LABELS } from '../expenses/labels'
import type { ExpenseRegisteredState } from '../expenses/navigationState'

export function FinancePage() {
  const data = useDemoData()
  const { registeredTenantName, registeredPaidAt, registeredExpenseDescription, registeredExpenseAmount } =
    useNavigationState<PaymentRegisteredState & ExpenseRegisteredState>()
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

      {registeredExpenseDescription && registeredExpenseAmount !== undefined && (
        <Notice title="Despesa registrada com sucesso." withCheck className="mt-4">
          {registeredExpenseDescription}: {formatCurrency(registeredExpenseAmount)}. O saldo do mês já foi atualizado.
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
          <ul className="mt-2">
            {view.expenses.map((expense) => (
              <li
                key={expense.id}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-line py-2.5 text-xs last:border-0"
              >
                <span>
                  <span className="font-bold">{shortPropertyName(expense.propertyName)}</span>
                  <span className="text-muted">
                    {' '}
                    · {expense.description} · {EXPENSE_CATEGORY_LABELS[expense.category]} ·{' '}
                    {formatDayMonth(expense.date)}
                  </span>
                </span>
                <span className="flex items-center gap-2">
                  {!expense.paid && <StatusBadge tone="warning">A pagar</StatusBadge>}
                  <span className="font-bold">{formatCurrency(expense.amount)}</span>
                </span>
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
