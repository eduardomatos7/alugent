import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { paths } from '../../app/routes'
import type { ChargeDetails } from '../../data/selectors'
import { formatCurrency, formatDate } from '../../lib/format'
import { ChargeStatusBadge } from '../charges/ChargeStatusBadge'

export function UpcomingDueTable({ charges }: { charges: ChargeDetails[] }) {
  if (charges.length === 0) {
    return <p className="rounded-xl border border-line bg-white px-5 py-6 text-sm text-muted">Nenhum aluguel em aberto neste mês.</p>
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white">
      <table className="w-full min-w-[560px] text-left text-[13px]">
        <thead className="bg-surface text-[10px] font-bold tracking-wider text-muted uppercase">
          <tr>
            <th className="px-5 py-3">Inquilino / Imóvel</th>
            <th className="px-5 py-3">Vencimento</th>
            <th className="px-5 py-3">Valor</th>
            <th className="px-5 py-3">Situação</th>
            <th className="px-5 py-3" aria-label="Ações" />
          </tr>
        </thead>
        <tbody>
          {charges.map(({ charge, status, tenant, property }) => (
            <tr key={charge.id} className="border-t border-line">
              <td className="px-5 py-3.5 font-bold">
                {tenant.name} · {property.name.replace('Apartamento', 'Apto')}
              </td>
              <td className="px-5 py-3.5 text-muted">{formatDate(charge.dueDate)}</td>
              <td className="px-5 py-3.5 text-muted">{formatCurrency(charge.amount)}</td>
              <td className="px-5 py-3.5">
                <ChargeStatusBadge status={status} />
              </td>
              <td className="px-5 py-3.5 text-right">
                <Link to={paths.charge(charge.id)} className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink">
                  Ver cobrança <ArrowRight size={13} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
