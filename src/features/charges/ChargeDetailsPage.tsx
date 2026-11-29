import { ArrowRight } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { paths } from '../../app/routes'
import { BackLink } from '../../components/ui/BackLink'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Field, Input } from '../../components/ui/Form'
import { PageHeader } from '../../components/ui/PageHeader'
import { formatCurrency, formatDate, formatDateTime, formatMonthName } from '../../lib/format'
import { AmountBreakdown } from './components/AmountBreakdown'
import { ChargeDueBadge } from './components/ChargeDueBadge'
import { PixPaymentPanel } from './components/PixPaymentPanel'
import { CHANNEL_LABELS, PAYMENT_METHOD_LABELS } from './labels'
import { useChargeView, type ChargeView } from './useChargeView'

export function ChargeDetailsPage() {
  const view = useChargeView()
  if (!view) return <Navigate to={paths.charges} replace />

  const { charge, status, tenant, property, amountDue, pixCode } = view
  const lastMessage = view.messages[0]
  const monthName = formatMonthName(charge.referenceMonth)

  return (
    <>
      <PageHeader title="Detalhes da cobrança" subtitle="Confira os dados antes de registrar o recebimento." />
      <BackLink to={paths.finance} label="Voltar ao financeiro" />

      <div className="grid items-start gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card className="space-y-6 p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold">Aluguel de {monthName}</h2>
              <ChargeDueBadge {...view} />
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight">{formatCurrency(charge.amount)}</p>
            <p className="mt-1 text-xs text-muted">
              Vencimento em {formatDate(charge.dueDate)}
              {status === 'pending' && ' · Sem encargos adicionais'}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Inquilino" htmlFor="tenant">
              <Input id="tenant" value={tenant.name} readOnly />
            </Field>
            <Field label="Imóvel" htmlFor="property">
              <Input
                id="property"
                value={property.building ? `${property.name} · ${property.building}` : property.name}
                readOnly
              />
            </Field>
          </div>

          {status === 'overdue' && <AmountBreakdown amountDue={amountDue} />}

          {status === 'paid' ? (
            <PaidSummary view={view} />
          ) : (
            <>
              <PixPaymentPanel code={pixCode} amount={amountDue.total} />
              <p className="text-xs font-bold">O status só muda quando você registra o recebimento.</p>
            </>
          )}
        </Card>

        {status !== 'paid' && <NextStepsCard chargeId={charge.id} />}
      </div>

      {lastMessage && (
        <p className="mt-4 text-xs text-muted">
          Último contato por {CHANNEL_LABELS[lastMessage.channel]} em {formatDateTime(lastMessage.sentAt)}.{' '}
          <Link
            to={paths.chargeHistory(charge.id)}
            className="inline-flex items-center gap-0.5 font-bold text-brand-dark"
          >
            Ver histórico <ArrowRight size={12} />
          </Link>
        </p>
      )}
    </>
  )
}

function PaidSummary({ view: { charge } }: { view: ChargeView }) {
  return (
    <div className="rounded-lg bg-brand-soft px-4 py-3 text-xs">
      <p className="text-[13px] font-bold text-brand-dark">Aluguel recebido</p>
      <p className="mt-1 text-muted">
        {formatCurrency(charge.receivedAmount ?? charge.amount)} em {formatDate(charge.paidAt!)}
        {charge.paymentMethod && ` via ${PAYMENT_METHOD_LABELS[charge.paymentMethod]}`}.
        {charge.note && ` ${charge.note}`}
      </p>
    </div>
  )
}

function NextStepsCard({ chargeId }: { chargeId: string }) {
  return (
    <Card className="space-y-6 p-5">
      <div>
        <h2 className="text-[15px] font-bold">Já recebeu este aluguel?</h2>
        <p className="mt-1 text-xs text-muted">
          Confira o crédito na sua conta bancária antes de atualizar o pagamento.
        </p>
        <ButtonLink to={paths.registerPayment(chargeId)} className="mt-4">
          Registrar recebimento
        </ButtonLink>
      </div>
      <div className="border-t border-line pt-5">
        <h2 className="text-[13px] font-bold">Ainda não recebeu?</h2>
        <ButtonLink to={paths.chargeReminder(chargeId)} variant="secondary" className="mt-3">
          Enviar lembrete amigável
        </ButtonLink>
      </div>
    </Card>
  )
}
