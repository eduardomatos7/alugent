import { ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { paths } from '../../../app/routes'
import { ButtonLink } from '../../../components/ui/Button'
import { Card, CardHeader } from '../../../components/ui/Card'
import { StatCard } from '../../../components/ui/StatCard'
import { Table, TableCell, TableRow } from '../../../components/ui/Table'
import type { PropertyDetails } from '../../../data/propertySelectors'
import { formatCurrency, formatCurrencyShort, formatDate, formatMonthLong } from '../../../lib/format'
import { ChargeStatusBadge } from '../../charges/ChargeStatusBadge'

export function FinanceTab({ details: { property, charges, expenses } }: { details: PropertyDetails }) {
  const received = charges.reduce((total, c) => total + (c.charge.receivedAmount ?? 0), 0)
  const expensesTotal = expenses.reduce((total, expense) => total + expense.amount, 0)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        <StatCard label="Recebido no período" value={formatCurrencyShort(received)} highlight />
        <StatCard label="Despesas" value={formatCurrencyShort(expensesTotal)} />
        <StatCard label="Resultado" value={formatCurrencyShort(received - expensesTotal)} />
      </div>

      <section>
        <h2 className="mb-3 text-[15px] font-bold">Aluguéis</h2>
        {charges.length === 0 ? (
          <Card className="px-5 py-6 text-sm text-muted">Nenhum aluguel registrado para este imóvel.</Card>
        ) : (
          <Table headers={['Referência', 'Vencimento', 'Valor', 'Situação', '']}>
            {charges.map(({ charge, status }) => (
              <TableRow key={charge.id}>
                <TableCell className="font-bold">{formatMonthLong(charge.referenceMonth)}</TableCell>
                <TableCell className="text-muted">{formatDate(charge.dueDate)}</TableCell>
                <TableCell className="text-muted">{formatCurrency(charge.receivedAmount ?? charge.amount)}</TableCell>
                <TableCell>
                  <ChargeStatusBadge status={status} />
                </TableCell>
                <TableCell className="text-right">
                  <Link
                    to={paths.charge(charge.id)}
                    className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink"
                  >
                    Ver cobrança <ArrowRight size={13} />
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </Table>
        )}
      </section>

      <Card className="pb-5">
        <CardHeader
          title="Despesas"
          action={
            <ButtonLink to={paths.newExpenseFor(property.id)} variant="secondary" size="sm">
              <Plus size={14} /> Registrar despesa
            </ButtonLink>
          }
        />
        {expenses.length === 0 ? (
          <p className="mt-3 px-5 text-xs text-muted">Nenhuma despesa registrada.</p>
        ) : (
          <ul className="mt-2 px-5">
            {expenses.map((expense) => (
              <li key={expense.id} className="flex justify-between border-b border-line py-3 text-xs last:border-0">
                <span>
                  <span className="font-bold">{expense.description}</span>
                  <span className="text-muted"> · {formatDate(expense.date)}</span>
                </span>
                <span className="font-bold">{formatCurrency(expense.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
