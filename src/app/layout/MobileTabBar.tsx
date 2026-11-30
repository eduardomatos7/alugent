import clsx from 'clsx'
import { Link, useLocation } from 'react-router-dom'
import { findSection, mobileTabs } from './navigation'

export function MobileTabBar() {
  const { pathname } = useLocation()
  const activePath = findSection(pathname).path

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-3 border-t border-white/10 bg-ink lg:hidden">
      {mobileTabs.map((tab) => {
        const active = tab.path === activePath
        const Icon = tab.icon
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={clsx(
              'flex flex-col items-center gap-1 border-t-2 py-2.5 text-[11px]',
              active ? 'border-brand font-bold text-brand' : 'border-transparent text-slate-400',
            )}
          >
            <Icon size={18} />
            {tab.label}
          </Link>
        )
      })}
    </nav>
  )
}
