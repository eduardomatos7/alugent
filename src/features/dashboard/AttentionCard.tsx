import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { paths } from '../../app/routes'
import { ButtonLink } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { StatusBadge } from '../../components/ui/StatusBadge'
import type { ChargeDetails, UpcomingAdjustment } from '../../data/selectors'
import type { Incident } from '../../data/types'
import { formatCurrencyShort, formatDayMonth } from '../../lib/format'
import { firstName } from '../../lib/names'

interface AttentionItem {
  key: string
  title: string
  detail: string
  urgent: boolean
  action: { label: string; to: string; kind: 'button' | 'link' }
}

const MONTHS = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
]

interface AttentionCardProps {
  overdueCharges: ChargeDetails[]
  adjustments: UpcomingAdjustment[]
  openIncidents: Incident[]
}

export function AttentionCard({ overdueCharges, adjustments, openIncidents }: AttentionCardProps) {
  const items: AttentionItem[] = [
    ...overdueCharges.map((c) => ({
      key: c.charge.id,
      title: `Aluguel de ${firstName(c.tenant.name)} em atraso`,
      detail: `${formatCurrencyShort(c.charge.amount)} · venceu em ${formatDayMonth(c.charge.dueDate)}`,
      urgent: true,
      action: { label: 'Lembrar', to: paths.chargeReminder(c.charge.id), kind: 'button' as const },
    })),
    ...adjustments.slice(0, 1).map((a) => ({
      key: `adj-${a.lease.id}`,
      title: `Reajuste em ${MONTHS[Number(a.date.slice(5, 7)) - 1]}`,
      detail: `${a.property.name} · ${a.lease.adjustmentIndex}`,
      urgent: false,
      action: { label: 'Ver', to: paths.adjustments, kind: 'link' as const },
    })),
  ]

  if (openIncidents.length > 0) {
    const highPriority = openIncidents.filter((i) => i.priority === 'high').length
    items.push({
      key: 'incidents',
      title: `${openIncidents.length} ${openIncidents.length === 1 ? 'ocorrência aberta' : 'ocorrências abertas'}`,
      detail: highPriority > 0 ? `${highPriority} sinalizada como prioridade` : 'Nenhuma prioritária',
      urgent: false,
      action: { label: 'Ver', to: paths.incidents, kind: 'link' },
    })
  }

  return (
    <Card>
      <CardHeader
        title="Precisa da sua atenção"
        action={
          <StatusBadge tone="warning">
            {items.length} {items.length === 1 ? 'item' : 'itens'}
          </StatusBadge>
        }
      />
      <ol className="mt-2 px-5 pb-3">
        {items.length === 0 && <li className="py-6 text-center text-sm text-muted">Tudo em dia por aqui. 🎉</li>}
        {items.map((item, index) => (
          <li key={item.key} className="flex items-center gap-3 border-b border-line py-3 last:border-0">
            <span className={clsx('w-5 text-[11px] font-bold', item.urgent ? 'text-danger' : 'text-brand-dark')}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold">{item.title}</p>
              <p className="truncate text-[11px] text-muted">{item.detail}</p>
            </div>
            {item.action.kind === 'button' ? (
              <ButtonLink to={item.action.to} variant="secondary" size="sm">
                {item.action.label}
              </ButtonLink>
            ) : (
              <Link to={item.action.to} className="inline-flex items-center gap-0.5 text-xs font-bold text-brand-dark">
                {item.action.label} <ArrowUpRight size={13} />
              </Link>
            )}
          </li>
        ))}
      </ol>
    </Card>
  )
}
