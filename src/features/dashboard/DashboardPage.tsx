import { ArrowUpRight, ChevronDown, Plus } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { paths } from '../../app/routes'
import { Button, ButtonLink } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatCard } from '../../components/ui/StatCard'
import {
  getMonthlyHistory,
  getMonthSummary,
  getOpenCharges,
  getOpenIncidents,
  getUpcomingAdjustments,
  useDemoData,
} from '../../data/selectors'
import { currentMonth, today } from '../../lib/demoClock'
import { formatCurrency, formatCurrencyShort, formatDayMonth, formatMonthLong, formatPercent } from '../../lib/format'
import { ADJUSTMENT_ALERT_WINDOW_DAYS } from '../../lib/rentAdjustment'
import { AttentionCard } from './AttentionCard'
import { FinanceChart } from './FinanceChart'
import { UpcomingDueTable } from './UpcomingDueTable'

export function DashboardPage() {
  const data = useDemoData()
  const month = currentMonth()

  const view = useMemo(() => {
    const openCharges = getOpenCharges(data, month, today())
    return {
      summary: getMonthSummary(data, month),
      history: getMonthlyHistory(data, month, 6),
      openCharges,
      overdueCharges: openCharges.filter((c) => c.status === 'overdue'),
      adjustments: getUpcomingAdjustments(data, today(), ADJUSTMENT_ALERT_WINDOW_DAYS),
      openIncidents: getOpenIncidents(data),
    }
  }, [data, month])

  const { summary } = view
  const receivedShare = summary.expected ? (summary.received / summary.expected) * 100 : 0
  const vacant = summary.totalProperties - summary.occupiedProperties
  const latestActivity = data.activity[0]

  return (
    <>
      <PageHeader
        title="Visão geral"
        subtitle="Tudo o que você precisa acompanhar, em um só lugar."
        actions={
          <>
            <span className="hidden sm:block">
              <Button variant="secondary">
                {formatMonthLong(month)} <ChevronDown size={15} />
              </Button>
            </span>
            <ButtonLink to={paths.newLease}>
              <Plus size={16} /> Nova locação
            </ButtonLink>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        <StatCard
          label="Aluguéis previstos"
          value={formatCurrencyShort(summary.expected)}
          hint={`${summary.activeLeases} locações ativas`}
        />
        <StatCard
          label="Recebido no mês"
          value={formatCurrencyShort(summary.received)}
          hint={`${formatPercent(receivedShare)} do previsto`}
          highlight
        />
        <StatCard
          label="Pendente e em atraso"
          value={formatCurrencyShort(summary.open)}
          hint={`${summary.openCount} ${summary.openCount === 1 ? 'pagamento' : 'pagamentos'} para acompanhar`}
        />
        <StatCard
          label="Imóveis ocupados"
          value={`${summary.occupiedProperties} de ${summary.totalProperties}`}
          hint={
            vacant > 0 ? `${vacant} ${vacant === 1 ? 'imóvel disponível' : 'imóveis disponíveis'}` : 'Carteira completa'
          }
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <FinanceChart data={view.history} />
        <AttentionCard
          overdueCharges={view.overdueCharges}
          adjustments={view.adjustments}
          openIncidents={view.openIncidents}
        />
      </div>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[15px] font-bold">Próximos vencimentos</h2>
          <Link to={paths.finance} className="inline-flex items-center gap-0.5 text-xs font-bold text-brand-dark">
            Ver financeiro <ArrowUpRight size={13} />
          </Link>
        </div>
        <UpcomingDueTable charges={view.openCharges} />
      </section>

      <section className="mt-6 flex flex-wrap items-end justify-between gap-2 text-xs text-muted">
        <div>
          <h2 className="mb-1 text-[13px] font-bold text-ink">Atividade recente</h2>
          {latestActivity && (
            <p>
              {formatDayMonth(latestActivity.date)} · {latestActivity.description}
            </p>
          )}
        </div>
        <p>Despesas no mês: {formatCurrency(summary.expenses)}</p>
      </section>
    </>
  )
}
