import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card, CardHeader } from '../../components/ui/Card'
import type { MonthPoint } from '../../data/selectors'
import { formatCurrency } from '../../lib/format'

const EXPECTED_COLOR = '#E1E6E3'
const RECEIVED_COLOR = '#12D987'

function Legend() {
  return (
    <div className="flex items-center gap-4 text-[11px] text-muted">
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full" style={{ background: EXPECTED_COLOR }} /> Previsto
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-2 rounded-full" style={{ background: RECEIVED_COLOR }} /> Recebido
      </span>
    </div>
  )
}

const TICK_STEP = 5000

export function FinanceChart({ data }: { data: MonthPoint[] }) {
  const max = Math.max(TICK_STEP, ...data.map((d) => Math.max(d.expected, d.received)))
  const top = Math.ceil(max / TICK_STEP) * TICK_STEP
  const ticks = Array.from({ length: top / TICK_STEP + 1 }, (_, i) => i * TICK_STEP)

  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Seu financeiro, de perto"
        subtitle={`Receitas previstas e recebidas nos últimos ${data.length} meses`}
        action={<Legend />}
      />
      <div className="h-56 px-2 pt-4 pb-3">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4} margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#EEF1EF" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#777F89' }} />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={48}
              domain={[0, top]}
              ticks={ticks}
              tick={{ fontSize: 11, fill: '#777F89' }}
              tickFormatter={(value: number) => (value === 0 ? '0' : `${value / 1000} mil`)}
            />
            <Tooltip
              cursor={{ fill: '#F4F6F5' }}
              formatter={(value: number, name: string) => [
                formatCurrency(value),
                name === 'expected' ? 'Previsto' : 'Recebido',
              ]}
              contentStyle={{ borderRadius: 10, border: '1px solid #E8ECEA', fontSize: 12 }}
            />
            <Bar dataKey="expected" fill={EXPECTED_COLOR} radius={[3, 3, 0, 0]} maxBarSize={18} />
            <Bar dataKey="received" fill={RECEIVED_COLOR} radius={[3, 3, 0, 0]} maxBarSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
