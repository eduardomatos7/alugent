import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { paths } from '../../app/routes'
import { Card } from '../../components/ui/Card'
import { Table, TableCell, TableRow } from '../../components/ui/Table'
import type { ChargeDetails } from '../../data/selectors'
import { formatCurrency, formatDate } from '../../lib/format'
import { shortPropertyName } from '../../lib/names'
import { ChargeStatusBadge } from '../charges/ChargeStatusBadge'

export function UpcomingDueTable({ charges }: { charges: ChargeDetails[] }) {
  if (charges.length === 0) {
    return <Card className="px-5 py-6 text-sm text-muted">Nenhum aluguel em aberto neste mês.</Card>
  }

  return (
    <Table headers={['Inquilino / Imóvel', 'Vencimento', 'Valor', 'Situação', '']}>
      {charges.map(({ charge, status, tenant, property }) => (
        <TableRow key={charge.id}>
          <TableCell className="font-bold">
            {tenant.name} · {shortPropertyName(property.name)}
          </TableCell>
          <TableCell className="text-muted">{formatDate(charge.dueDate)}</TableCell>
          <TableCell className="text-muted">{formatCurrency(charge.amount)}</TableCell>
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
  )
}
