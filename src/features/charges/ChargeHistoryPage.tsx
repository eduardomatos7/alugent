import { Navigate } from 'react-router-dom'
import { paths } from '../../app/routes'
import { useNavigationState } from '../../app/useNavigationState'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge, type BadgeTone } from '../../components/ui/StatusBadge'
import type { ChargeStatus, Message } from '../../data/types'
import { formatDate, formatDateTime } from '../../lib/format'
import { CHANNEL_LABELS, MESSAGE_KIND_LABELS } from './labels'
import type { ReminderSentState } from './navigationState'
import { hasPixCode, stripPixCode } from './reminderMessage'
import { useChargeView } from './useChargeView'

const PAYMENT_STATUS: Record<ChargeStatus, { tone: BadgeTone; label: string }> = {
  overdue: { tone: 'danger', label: 'Pagamento em atraso' },
  pending: { tone: 'warning', label: 'Pagamento a vencer' },
  paid: { tone: 'success', label: 'Pagamento recebido' },
}

export function ChargeHistoryPage() {
  const view = useChargeView()
  const { sentChannel } = useNavigationState<ReminderSentState>()
  if (!view) return <Navigate to={paths.charges} replace />

  const { charge, status, tenant, property, messages } = view
  const paymentStatus = PAYMENT_STATUS[status]

  return (
    <>
      <PageHeader title="Histórico da cobrança" subtitle="Acompanhe as comunicações desta locação." />

      {sentChannel && (
        <Notice title="Lembrete registrado na demonstração" withCheck className="mb-4">
          Nenhuma mensagem real foi enviada por {CHANNEL_LABELS[sentChannel]}.{' '}
          {status !== 'paid' && 'O pagamento continua em aberto.'}
        </Notice>
      )}

      <div className="grid items-start gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-5">
          <h2 className="text-lg font-bold">
            {tenant.name} · {property.name}
          </h2>
          <StatusBadge tone={paymentStatus.tone} className="mt-2">
            {paymentStatus.label}
          </StatusBadge>

          {messages.length === 0 ? (
            <p className="mt-6 text-sm text-muted">Nenhuma comunicação enviada para esta cobrança.</p>
          ) : (
            <ol className="mt-4">
              {messages.map((message) => (
                <MessageEntry key={message.id} message={message} />
              ))}
            </ol>
          )}
        </Card>

        <Card className="space-y-4 p-5">
          {status === 'paid' ? (
            <>
              <h2 className="text-[15px] font-bold">Tudo certo por aqui</h2>
              <p className="text-xs text-muted">Recebimento registrado em {formatDate(charge.paidAt!)}.</p>
            </>
          ) : (
            <>
              <h2 className="text-[15px] font-bold">O próximo passo é seu</h2>
              <p className="text-xs text-muted">
                Quando identificar o crédito no banco, volte à cobrança e registre o recebimento.
              </p>
            </>
          )}
          <div className="flex flex-wrap gap-2">
            <ButtonLink to={paths.charge(charge.id)}>Ver cobrança</ButtonLink>
            <ButtonLink to={paths.charges} variant="secondary">
              Voltar às cobranças
            </ButtonLink>
          </div>
        </Card>
      </div>
    </>
  )
}

function MessageEntry({ message }: { message: Message }) {
  return (
    <li className="border-b border-line py-4 last:border-0">
      <p className="text-[11px] text-muted">{formatDateTime(message.sentAt)}</p>
      <p className="mt-1 text-[13px] font-bold">
        {MESSAGE_KIND_LABELS[message.kind]} · {CHANNEL_LABELS[message.channel]}
        {message.simulated && <span className="font-normal text-muted"> (envio simulado)</span>}
      </p>
      {hasPixCode(message.body) && <p className="mt-0.5 text-[11px] text-muted">Pix com valor preenchido incluído</p>}
      <blockquote className="mt-3 rounded-lg bg-surface p-3 text-xs leading-relaxed whitespace-pre-line text-muted">
        {stripPixCode(message.body)}
      </blockquote>
    </li>
  )
}
