import { Mail, Phone } from 'lucide-react'
import { paths } from '../../../app/routes'
import { ButtonLink } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { StatusBadge } from '../../../components/ui/StatusBadge'
import type { TenantSummary } from '../../../data/tenantSelectors'
import { formatDateTime } from '../../../lib/format'
import { CHANNEL_LABELS, MESSAGE_KIND_LABELS } from '../../charges/labels'
import { TENANT_PAYMENT_STATUS } from '../labels'

export function TenantDetailsCard({ summary }: { summary: TenantSummary }) {
  const { tenant, property, currentCharge, paymentStatus, lastMessage } = summary
  const payment = TENANT_PAYMENT_STATUS[paymentStatus]
  const needsReminder = paymentStatus === 'overdue' || paymentStatus === 'pending'

  return (
    <Card className="mt-4 flex flex-wrap items-center justify-between gap-4 p-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-[15px] font-bold">
            {tenant.name} · {property.name}
          </h2>
          <StatusBadge tone={payment.tone}>{payment.label}</StatusBadge>
        </div>
        <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <a href={`mailto:${tenant.email}`} className="inline-flex items-center gap-1 hover:text-ink">
            <Mail size={12} /> {tenant.email}
          </a>
          <a href={`tel:${tenant.phone}`} className="inline-flex items-center gap-1 hover:text-ink">
            <Phone size={12} /> {tenant.phone}
          </a>
        </p>
        <p className="mt-2 text-xs text-muted">
          {lastMessage
            ? `Última comunicação: ${MESSAGE_KIND_LABELS[lastMessage.kind].toLowerCase()} por ${CHANNEL_LABELS[lastMessage.channel]} em ${formatDateTime(lastMessage.sentAt)}.`
            : 'Nenhuma comunicação registrada.'}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <ButtonLink to={paths.property(property.id)} variant="secondary">
          Ver imóvel
        </ButtonLink>
        {currentCharge && (
          <ButtonLink to={paths.chargeHistory(currentCharge.charge.id)} variant="secondary">
            Ver histórico
          </ButtonLink>
        )}
        {currentCharge && needsReminder && (
          <ButtonLink to={paths.chargeReminder(currentCharge.charge.id)}>Enviar lembrete</ButtonLink>
        )}
      </div>
    </Card>
  )
}
