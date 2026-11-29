import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { paths } from '../../../app/routes'
import { StatusBadge } from '../../../components/ui/StatusBadge'
import type { PropertySummary } from '../../../data/propertySelectors'
import { formatCurrency } from '../../../lib/format'
import { pluralize } from '../../../lib/text'
import { OCCUPANCY, describePropertyFeatures } from '../labels'

export function PropertyCard({ summary }: { summary: PropertySummary }) {
  const { property, occupancy, lease, tenant, overdueCount, openIncidentsCount } = summary
  const occupancyBadge = OCCUPANCY[occupancy]
  const rent = lease?.rentAmount ?? property.listedRent

  return (
    <Link
      to={paths.property(property.id)}
      className="group flex flex-col rounded-xl border border-line bg-white p-5 transition hover:border-brand hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-xs font-extrabold text-brand-dark">
          {String(property.number).padStart(2, '0')}
        </span>
        <StatusBadge tone={occupancyBadge.tone}>{occupancyBadge.label}</StatusBadge>
      </div>

      <div className="flex-1">
        <h2 className="mt-4 text-[15px] font-bold">{property.name}</h2>
        <p className="mt-0.5 text-xs text-muted">{property.address}</p>
        <p className="mt-0.5 text-[11px] text-muted">{describePropertyFeatures(property)}</p>

        {(overdueCount > 0 || openIncidentsCount > 0) && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {overdueCount > 0 && <StatusBadge tone="danger">Aluguel em atraso</StatusBadge>}
            {openIncidentsCount > 0 && (
              <StatusBadge tone="warning">
                {pluralize(openIncidentsCount, 'ocorrência aberta', 'ocorrências abertas')}
              </StatusBadge>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
        <div>
          <p className="text-[10px] font-bold tracking-wider text-muted uppercase">Inquilino</p>
          <p className="mt-0.5 text-[13px] font-bold">{tenant?.name ?? 'Sem inquilino'}</p>
        </div>
        <p className="text-right text-lg font-extrabold tracking-tight">
          {formatCurrency(rent)}
          <span className="block text-[10px] font-normal text-muted">/ mês</span>
        </p>
      </div>

      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-dark group-hover:underline">
        {occupancy === 'vacant' ? 'Disponível para locação' : 'Ver detalhes'} <ArrowRight size={13} />
      </span>
    </Link>
  )
}
