import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { paths } from '../../app/routes'
import { BackLink } from '../../components/ui/BackLink'
import { Button, ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Field, Input, Select, Textarea } from '../../components/ui/Form'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { useDemoStore } from '../../data/store'
import type { PaymentMethod } from '../../data/types'
import { today } from '../../lib/demoClock'
import { formatMonthLong } from '../../lib/format'
import { PAYMENT_METHOD_LABELS } from './labels'
import type { PaymentRegisteredState } from './navigationState'
import { useChargeView, type ChargeView } from './useChargeView'

const PAYMENT_METHODS = Object.keys(PAYMENT_METHOD_LABELS) as PaymentMethod[]

export function RegisterPaymentPage() {
  const view = useChargeView()
  const [wasPaidOnArrival] = useState(view?.status === 'paid')

  if (!view) return <Navigate to={paths.charges} replace />
  if (wasPaidOnArrival) return <Navigate to={paths.charge(view.charge.id)} replace />
  return <RegisterPaymentForm view={view} />
}

function RegisterPaymentForm({ view }: { view: ChargeView }) {
  const navigate = useNavigate()
  const registerPayment = useDemoStore((s) => s.registerPayment)
  const { charge, tenant, property, amountDue } = view

  const [receivedAmount, setReceivedAmount] = useState(amountDue.total.toFixed(2))
  const [paidAt, setPaidAt] = useState(today())
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix')
  const [note, setNote] = useState('')

  const amount = Number(receivedAmount)
  const isValid = amount > 0 && paidAt !== ''

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!isValid) return

    registerPayment({
      chargeId: charge.id,
      receivedAmount: amount,
      paidAt,
      paymentMethod,
      note: note.trim() || undefined,
    })
    const state: PaymentRegisteredState = { registeredTenantName: tenant.name, registeredPaidAt: paidAt }
    navigate(paths.finance, { state })
  }

  return (
    <>
      <PageHeader title="Registrar recebimento" subtitle="Atualize o pagamento após conferir sua conta." />
      <BackLink to={paths.charge(charge.id)} label="Voltar à cobrança" />

      <Card className="mx-auto max-w-2xl p-6">
        <h2 className="text-lg font-bold">Confirme os dados do recebimento</h2>
        <p className="mt-1 text-xs text-muted">
          {tenant.name} · {property.name} · {formatMonthLong(charge.referenceMonth)}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Valor recebido (R$)" htmlFor="receivedAmount">
            <Input
              id="receivedAmount"
              type="number"
              min="0.01"
              step="0.01"
              required
              value={receivedAmount}
              onChange={(event) => setReceivedAmount(event.target.value)}
            />
          </Field>
          <Field label="Data do recebimento" htmlFor="paidAt">
            <Input
              id="paidAt"
              type="date"
              required
              max={today()}
              value={paidAt}
              onChange={(event) => setPaidAt(event.target.value)}
            />
          </Field>
          <Field label="Forma de pagamento" htmlFor="paymentMethod" className="sm:col-span-2">
            <Select
              id="paymentMethod"
              value={paymentMethod}
              onChange={(event) => setPaymentMethod(event.target.value as PaymentMethod)}
            >
              {PAYMENT_METHODS.map((method) => (
                <option key={method} value={method}>
                  {PAYMENT_METHOD_LABELS[method]}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Observação (opcional)" htmlFor="note" className="sm:col-span-2">
            <Textarea
              id="note"
              rows={2}
              placeholder="Ex.: Recebimento conferido no extrato bancário."
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </Field>

          <Notice className="sm:col-span-2">Ao confirmar, o aluguel será marcado como recebido manualmente.</Notice>

          <div className="flex justify-between gap-2 sm:col-span-2">
            <ButtonLink to={paths.charge(charge.id)} variant="secondary">
              Cancelar
            </ButtonLink>
            <Button type="submit" disabled={!isValid}>
              Confirmar recebimento
            </Button>
          </div>
        </form>
      </Card>
    </>
  )
}
