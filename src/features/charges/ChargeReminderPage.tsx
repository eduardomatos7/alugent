import { ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { paths } from '../../app/routes'
import { BackLink } from '../../components/ui/BackLink'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Field, Input, Textarea } from '../../components/ui/Form'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { SegmentedControl, type SegmentedOption } from '../../components/ui/SegmentedControl'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { useDemoStore } from '../../data/store'
import type { MessageChannel } from '../../data/types'
import { today } from '../../lib/demoClock'
import { formatCurrency, formatDayMonth, formatMonthLong } from '../../lib/format'
import { PixPaymentPanel } from './components/PixPaymentPanel'
import { CHANNEL_LABELS, MESSAGE_KIND_LABELS } from './labels'
import type { ReminderSentState } from './navigationState'
import { appendPixCode, buildReminderMessage, reminderKindFor } from './reminderMessage'
import { useChargeView, type ChargeView } from './useChargeView'

const CHANNEL_OPTIONS: SegmentedOption<MessageChannel>[] = [
  { value: 'whatsapp', label: CHANNEL_LABELS.whatsapp },
  { value: 'email', label: CHANNEL_LABELS.email },
]

export function ChargeReminderPage() {
  const view = useChargeView()
  if (!view) return <Navigate to={paths.charges} replace />
  if (view.status === 'paid') return <Navigate to={paths.charge(view.charge.id)} replace />
  return <ReminderForm view={view} />
}

function ReminderForm({ view }: { view: ChargeView }) {
  const navigate = useNavigate()
  const logMessage = useDemoStore((s) => s.logMessage)
  const { charge, status, lease, tenant, property, owner, amountDue, pixCode } = view

  const kind = reminderKindFor(status, charge.dueDate, today())
  const [channel, setChannel] = useState<MessageChannel>(owner.preferredChannel)
  const [message, setMessage] = useState(() =>
    buildReminderMessage({
      kind,
      tenantName: tenant.name,
      ownerName: owner.name,
      propertyName: property.name,
      referenceMonth: charge.referenceMonth,
      dueDate: charge.dueDate,
      amountDue,
    }),
  )

  const fullMessage = appendPixCode(message, pixCode)
  const recipient = channel === 'whatsapp' ? tenant.phone : tenant.email
  const externalUrl =
    channel === 'whatsapp'
      ? `https://wa.me/?text=${encodeURIComponent(fullMessage)}`
      : `mailto:${tenant.email}?subject=${encodeURIComponent('Lembrete de aluguel')}&body=${encodeURIComponent(fullMessage)}`

  function sendReminder() {
    logMessage({ leaseId: lease.id, chargeId: charge.id, channel, kind, body: fullMessage })
    const state: ReminderSentState = { sentChannel: channel }
    navigate(paths.chargeHistory(charge.id), { state })
  }

  return (
    <>
      <PageHeader title="Preparar lembrete" subtitle="Revise a mensagem antes de compartilhar com o inquilino." />
      <BackLink to={paths.charges} label="Voltar às cobranças" />

      <div className="grid items-start gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card className="space-y-8 p-5">
          <section className="space-y-4">
            <h2 className="text-[15px] font-bold">1. Destinatário e canal</h2>
            <Field label="Inquilino" htmlFor="recipient">
              <Input id="recipient" value={`${tenant.name} · ${property.name}`} readOnly />
            </Field>
            <div className="flex flex-wrap items-center gap-4">
              <SegmentedControl
                ariaLabel="Canal de envio"
                options={CHANNEL_OPTIONS}
                value={channel}
                onChange={setChannel}
              />
              <span className="text-xs text-muted">{recipient}</span>
            </div>
          </section>

          <section className="space-y-3">
            <div>
              <h2 className="text-[15px] font-bold">2. Revise sua mensagem</h2>
              <p className="mt-0.5 text-[11px] text-muted">Modelo: {MESSAGE_KIND_LABELS[kind].toLowerCase()}</p>
            </div>
            <Field label="Mensagem" htmlFor="message">
              <Textarea id="message" rows={9} value={message} onChange={(event) => setMessage(event.target.value)} />
            </Field>
            <StatusBadge tone="success">Pix de {formatCurrency(amountDue.total)} incluído</StatusBadge>
            <p className="text-[11px] text-muted">O código Pix completo é adicionado ao final da mensagem.</p>
          </section>
        </Card>

        <div className="space-y-4">
          <Card className="space-y-4 p-5">
            <div>
              <h2 className="text-[15px] font-bold">Antes de enviar</h2>
              <p className="mt-3 text-[10px] font-bold tracking-wider text-muted uppercase">
                {formatMonthLong(charge.referenceMonth)}
              </p>
              <p className="text-2xl font-extrabold tracking-tight">{formatCurrency(amountDue.total)}</p>
              <StatusBadge tone={status === 'overdue' ? 'danger' : 'warning'} className="mt-2">
                {status === 'overdue' ? 'Vencido' : 'Vence'} em {formatDayMonth(charge.dueDate)}
              </StatusBadge>
            </div>
            <dl className="space-y-2 border-t border-line pt-4 text-xs">
              <SummaryLine label="Canal" value={CHANNEL_LABELS[channel]} />
              <SummaryLine label="Destinatário" value={tenant.name} />
            </dl>
            <Notice>O envio é simulado neste protótipo. Nenhuma mensagem real será enviada.</Notice>
            <Button onClick={sendReminder} className="w-full">
              Simular envio por {CHANNEL_LABELS[channel]}
            </Button>
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1 text-xs font-bold text-brand-dark hover:underline"
            >
              Abrir no {CHANNEL_LABELS[channel]} <ExternalLink size={12} />
            </a>
          </Card>

          <Card className="p-5">
            <PixPaymentPanel code={pixCode} amount={amountDue.total} compact />
          </Card>
        </div>
      </div>
    </>
  )
}

function SummaryLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-muted">{label}</dt>
      <dd className="font-bold">{value}</dd>
    </div>
  )
}
