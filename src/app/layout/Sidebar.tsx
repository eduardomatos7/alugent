import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '../../components/ui/Logo'
import { getOpenIncidents, useDemoData } from '../../data/selectors'
import { paths } from '../routes'
import { useResetDemo } from '../useResetDemo'
import { findSection, sidebarItems } from './navigation'

export function Sidebar() {
  const { pathname } = useLocation()
  const data = useDemoData()
  const confirmReset = useResetDemo()
  const activePath = findSection(pathname).path
  const openIncidents = getOpenIncidents(data).length
  const occupied = new Set(data.leases.filter((l) => l.active).map((l) => l.propertyId)).size
  const occupancy = data.properties.length ? (occupied / data.properties.length) * 100 : 0

  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-white/10 bg-ink px-4 py-6 text-white lg:flex">
      <Link to={paths.dashboard} className="px-2">
        <Logo className="w-48" />
      </Link>

      <p className="mt-8 px-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Espaço do proprietário</p>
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
                active ? 'bg-white/10 font-bold text-brand' : 'text-slate-300 hover:bg-white/5 hover:text-white',
              )}
            >
              <Icon size={16} strokeWidth={active ? 2.4 : 1.8} />
              <span className="flex-1">{item.label}</span>
              {item.showIncidentCount && openIncidents > 0 && (
                <span className="rounded-md bg-white/10 px-1.5 text-[10px] font-bold text-slate-300">{openIncidents}</span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto space-y-5">
        <div className="rounded-xl bg-white/5 p-3">
          <p className="text-xs font-bold">Seu portfólio, organizado.</p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            {data.properties.length} imóveis · {data.owner.plan}
          </p>
          <div className="mt-2 h-1.5 rounded-full bg-white/10">
            <div className="h-1.5 rounded-full bg-brand" style={{ width: `${occupancy}%` }} />
          </div>
        </div>
        <div className="px-1">
          <p className="text-xs font-bold">{data.owner.name}</p>
          <Link
            to={paths.settings}
            className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] text-slate-400 hover:text-white"
          >
            Minha conta <ArrowUpRight size={12} />
          </Link>
          <button
            type="button"
            onClick={confirmReset}
            className="mt-2 block text-[11px] text-slate-400 underline-offset-2 hover:text-white hover:underline"
          >
            Reiniciar demonstração
          </button>
        </div>
      </div>
    </aside>
  )
}
