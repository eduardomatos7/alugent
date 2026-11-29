import { Sparkles } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { paths } from '../../app/routes'
import { Button, ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Field, Input, Select } from '../../components/ui/Form'
import { Notice } from '../../components/ui/Notice'
import { PageHeader } from '../../components/ui/PageHeader'
import { getMonthSummary, useDemoData } from '../../data/selectors'
import { useDemoStore } from '../../data/store'
import type { ExpenseCategory } from '../../data/types'
import { today } from '../../lib/demoClock'
import { formatCurrency, formatMonthName } from '../../lib/format'
import { EXPENSE_CATEGORY_LABELS } from './labels'
import type { ExpenseRegisteredState } from './navigationState'

const PROPERTY_PARAM = 'imovel'
const CATEGORIES = Object.keys(EXPENSE_CATEGORY_LABELS) as ExpenseCategory[]

type PaymentSituation = 'paid' | 'pending'

const DEMO_EXAMPLE = {
  propertyId: 'prop-apto-302',
  description: 'Visita técnica · avaliação de infiltração',
  amount: '180',
  category: 'maintenance' as ExpenseCategory,
}

export function NewExpensePage() {
  const data = useDemoData()
  const navigate = useNavigate()
  const addExpense = useDemoStore((s) => s.addExpense)
  const [searchParams] = useSearchParams()

  const requestedPropertyId = searchParams.get(PROPERTY_PARAM)
  const [propertyId, setPropertyId] = useState(
    data.properties.some((p) => p.id === requestedPropertyId) ? requestedPropertyId! : data.properties[0].id,
  )
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(today())
  const [category, setCategory] = useState<ExpenseCategory>('maintenance')
  const [situation, setSituation] = useState<PaymentSituation>('paid')

  const numericAmount = Number(amount)
  const isValid = description.trim() !== '' && numericAmount > 0 && date !== ''
  const month = date.slice(0, 7)
  const projectedMonthTotal = getMonthSummary(data, month).expenses + (numericAmount > 0 ? numericAmount : 0)

  function fillDemoExample() {
    setPropertyId(DEMO_EXAMPLE.propertyId)
    setDescription(DEMO_EXAMPLE.description)
    setAmount(DEMO_EXAMPLE.amount)
    setCategory(DEMO_EXAMPLE.category)
    setDate(today())
    setSituation('paid')
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!isValid) return
    addExpense({
      propertyId,
      description: description.trim(),
      amount: numericAmount,
      date,
      category,
      paid: situation === 'paid',
    })
    const state: ExpenseRegisteredState = {
      registeredExpenseDescription: description.trim(),
      registeredExpenseAmount: numericAmount,
    }
    navigate(paths.finance, { state })
  }

  return (
    <>
      <PageHeader
        title="Registrar despesa"
        subtitle="Organize os custos e mantenha seu saldo atualizado."
        actions={
          <Button variant="secondary" onClick={fillDemoExample}>
            <Sparkles size={15} /> Usar exemplo da demonstração
          </Button>
        }
      />

      <Card className="mx-auto max-w-2xl p-6">
        <h2 className="text-lg font-bold">Nova despesa</h2>
        <p className="mt-1 text-xs text-muted">Os custos ficam vinculados ao imóvel selecionado.</p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Imóvel *" htmlFor="property" className="sm:col-span-2">
            <Select id="property" value={propertyId} onChange={(event) => setPropertyId(event.target.value)}>
              {data.properties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.building ? `${p.name} · ${p.building}` : p.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Descrição *" htmlFor="description" className="sm:col-span-2">
            <Input
              id="description"
              required
              placeholder="Ex.: Troca do chuveiro"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
          </Field>
          <Field label="Valor (R$) *" htmlFor="amount">
            <Input
              id="amount"
              type="number"
              min="0.01"
              step="0.01"
              required
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </Field>
          <Field label="Data *" htmlFor="date">
            <Input id="date" type="date" required value={date} onChange={(event) => setDate(event.target.value)} />
          </Field>
          <Field label="Categoria" htmlFor="category">
            <Select
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value as ExpenseCategory)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {EXPENSE_CATEGORY_LABELS[c]}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Situação" htmlFor="situation">
            <Select
              id="situation"
              value={situation}
              onChange={(event) => setSituation(event.target.value as PaymentSituation)}
            >
              <option value="paid">Pago</option>
              <option value="pending">A pagar</option>
            </Select>
          </Field>

          {date && (
            <Notice title="Registro manual de despesa" className="sm:col-span-2">
              Após salvar, o total de despesas de {formatMonthName(month)} será {formatCurrency(projectedMonthTotal)}.
            </Notice>
          )}

          <div className="flex justify-between gap-2 sm:col-span-2">
            <ButtonLink to={paths.finance} variant="secondary">
              Cancelar
            </ButtonLink>
            <Button type="submit" disabled={!isValid}>
              Salvar despesa
            </Button>
          </div>
        </form>
      </Card>
    </>
  )
}
