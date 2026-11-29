import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '../../components/ui/Logo'
import { getOpenIncidents, useDemoData } from '../../data/selectors'
import { useDemoStore } from '../../data/store'
import { paths } from '../routes'
import { findSection, sidebarItems } from './navigation'

export function Sidebar() {
  const { pathname } = useLocation()
  const data = useDemoData()
  const resetDemo = useDemoStore((s) => s.resetDemo)
  const activePath = findSection(pathname).path
  const openIncidents = getOpenIncidents(data).length
  const occupied = new Set(data.leases.filter((l) => l.active).map((l) => l.propertyId)).size
  const occupancy = data.properties.length ? (occupied / data.properties.length) * 100 : 0

  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-line bg-white px-4 py-6 lg:flex">
      <Link to={paths.dashboard} className="px-2">
        <Logo />
        <p className="mt-1 text-[11px] text-muted">Sua locação sob controle.</p>
      </Link>

      <p className="mt-8 px-2 text-[10px] font-bold tracking-wider text-muted uppercase">Espaço do proprietário</p>
      <nav className="mt-2 flex flex-col gap-0.5">
        {sidebarItems.map((item) => {
          const active = item.path === activePath
          const Icon = item.icon
          return (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition',
                active ? 'bg-brand-soft font-bold text-brand-dark' : 'text-ink hover:bg-surface',
              )}
            >
              <Icon size={16} strokeWidth={active ? 2.4 : 1.8} />
              <span className="flex-1">{item.label}</span>
              {item.showIncidentCount && openIncidents > 0 && (
                <span className="rounded-md bg-line px-1.5 text-[10px] font-bold text-muted">{openIncidents}</span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto space-y-5">
        <div className="rounded-xl bg-surface p-3">
          <p className="text-xs font-bold">Seu portfólio, organizado.</p>
          <p className="mt-0.5 text-[11px] text-muted">
            {data.properties.length} imóveis · {data.owner.plan}
          </p>
          <div className="mt-2 h-1.5 rounded-full bg-line">
            <div className="h-1.5 rounded-full bg-brand" style={{ width: `${occupancy}%` }} />
          </div>
        </div>
        <div className="px-1">
          <p className="text-xs font-bold">{data.owner.name}</p>
          <Link
            to={paths.settings}
            className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] text-muted hover:text-ink"
          >
            Minha conta <ArrowUpRight size={12} />
          </Link>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reiniciar a demonstração? Todos os dados voltam ao estado inicial.')) resetDemo()
            }}
            className="mt-2 block text-[11px] text-muted underline-offset-2 hover:text-ink hover:underline"
          >
            Reiniciar demonstração
          </button>
        </div>
      </div>
    </aside>
  )
}
