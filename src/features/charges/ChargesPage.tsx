import { ArrowRight } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { paths } from '../../app/routes'
import { Card, CardHeader } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatCard } from '../../components/ui/StatCard'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { Table, TableCell, TableRow } from '../../components/ui/Table'
import {
  getMonthMessages,
  getOpenCharges,
  getRecentMessages,
  useDemoData,
  type ChargeDetails,
  type MessageDetails,
} from '../../data/selectors'
import { currentMonth, today } from '../../lib/demoClock'
import { formatCurrency, formatCurrencyShort, formatDate, formatDateTime, formatDayMonth } from '../../lib/format'
import { addDays } from '../../lib/dates'
import { shortPropertyName } from '../../lib/names'
import { ChargeStatusBadge } from './ChargeStatusBadge'
import { CHANNEL_LABELS, MESSAGE_KIND_LABELS } from './labels'

const RECENT_MESSAGES_LIMIT = 5

export function ChargesPage() {
  const data = useDemoData()

  const view = useMemo(() => {
    const openCharges = getOpenCharges(data, currentMonth(), today())
    const overdue = openCharges.filter((c) => c.status === 'overdue')
    const upcoming = openCharges.filter((c) => c.status === 'pending')
    const monthMessages = getMonthMessages(data, currentMonth())
    return {
      openCharges,
      overdue,
      upcoming,
      monthMessages,
      whatsappCount: monthMessages.filter((m) => m.channel === 'whatsapp').length,
      recentMessages: getRecentMessages(data, RECENT_MESSAGES_LIMIT),
    }
  }, [data])

  const sumAmounts = (charges: ChargeDetails[]) => charges.reduce((total, c) => total + c.charge.amount, 0)
  const nextDueDate = view.upcoming[0]?.charge.dueDate

  return (
    <>
      <PageHeader title="Cobranças" subtitle="Lembretes cordiais para manter as locações em dia." />

      <div className="grid gap-3 sm:grid-cols-3 md:gap-4">
        <StatCard
          label="Em atraso"
          value={formatCurrencyShort(sumAmounts(view.overdue))}
          hint={`${view.overdue.length} ${view.overdue.length === 1 ? 'cobrança' : 'cobranças'}`}
        />
        <StatCard
          label="A vencer"
          value={formatCurrencyShort(sumAmounts(view.upcoming))}
          hint={nextDueDate ? `Próximo vencimento: ${formatDayMonth(nextDueDate)}` : 'Nenhum vencimento pendente'}
        />
        <StatCard
          label="Comunicações no mês"
          value={view.monthMessages.length}
          hint={`${view.whatsappCount} WhatsApp · ${view.monthMessages.length - view.whatsappCount} e-mail`}
          highlight
        />
      </div>

      <section className="mt-8">
        <h2 className="mb-3 text-[15px] font-bold">Cobranças para acompanhar</h2>
        {view.openCharges.length === 0 ? (
          <Card className="px-5 py-6 text-sm text-muted">Todos os aluguéis do mês foram recebidos.</Card>
        ) : (
          <Table headers={['Inquilino / Imóvel', 'Vencimento', 'Valor', 'Situação', 'Ação']}>
            {view.openCharges.map((details) => (
              <OpenChargeRow
                key={details.charge.id}
                details={details}
                reminderDaysBefore={data.owner.reminderDaysBefore}
              />
            ))}
          </Table>
        )}
      </section>

      <Card className="mt-8">
        <CardHeader title="Histórico de comunicações" />
        <ul className="px-5 pt-2">
          {view.recentMessages.map((details) => (
            <MessageRow key={details.message.id} details={details} />
          ))}
        </ul>
        <p className="px-5 pt-2 pb-5 text-[11px] text-muted">
          As mensagens são cordiais e revisadas por você. O envio não confirma o pagamento.
        </p>
      </Card>
    </>
  )
}

function OpenChargeRow({ details, reminderDaysBefore }: { details: ChargeDetails; reminderDaysBefore: number }) {
  const { charge, status, tenant, property } = details
  const suggestedReminderDate = addDays(charge.dueDate, -reminderDaysBefore)
  return (
    <TableRow>
      <TableCell className="font-bold">
        <Link to={paths.charge(charge.id)} className="hover:underline">
          {tenant.name} · {shortPropertyName(property.name)}
        </Link>
      </TableCell>
      <TableCell className="text-muted">{formatDate(charge.dueDate)}</TableCell>
      <TableCell className="text-muted">{formatCurrency(charge.amount)}</TableCell>
      <TableCell>
        <ChargeStatusBadge status={status} />
      </TableCell>
      <TableCell>
        <Link
          to={paths.chargeReminder(charge.id)}
          className="inline-flex items-center gap-1 text-xs font-bold text-brand-dark hover:underline"
        >
          Preparar lembrete <ArrowRight size={13} />
        </Link>
        {status === 'pending' && (
          <span className="block text-[11px] text-muted">Sugerido em {formatDayMonth(suggestedReminderDate)}</span>
        )}
      </TableCell>
    </TableRow>
  )
}

function MessageRow({ details: { message, tenant } }: { details: MessageDetails }) {
  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b border-line py-3 text-xs last:border-0">
      <span className="w-24 text-muted">{formatDateTime(message.sentAt)}</span>
      <span className="min-w-48 flex-1 font-bold">
        {tenant.name} · {MESSAGE_KIND_LABELS[message.kind]}
      </span>
      <StatusBadge tone="success">{CHANNEL_LABELS[message.channel]}</StatusBadge>
      {message.chargeId && (
        <Link
          to={paths.chargeHistory(message.chargeId)}
          className="inline-flex items-center gap-1 font-bold text-brand-dark hover:underline"
        >
          Ver histórico <ArrowRight size={13} />
        </Link>
      )}
    </li>
  )
}
