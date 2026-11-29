import { ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Logo } from '../../components/ui/Logo'
import { useDemoStore } from '../../data/store'
import { paths } from '../routes'
import { findSection } from './navigation'

export function Topbar() {
  const { pathname } = useLocation()
  const owner = useDemoStore((s) => s.owner)
  const section = findSection(pathname)

  return (
    <>
      {/* Desktop: breadcrumb + owner */}
      <header className="hidden h-14 items-center justify-between border-b border-line bg-white px-8 lg:flex">
        <p className="text-xs text-muted">
          Meu espaço <span className="mx-1.5">/</span>
          <span className="text-ink">{section.label}</span>
        </p>
        <div className="flex items-center gap-6 text-xs">
          <span className="text-muted">{owner.city}</span>
          <Link to={paths.settings} className="inline-flex items-center gap-1 font-bold text-brand-dark">
            {owner.name.split(' ')[0]} <ChevronDown size={14} />
          </Link>
        </div>
      </header>

      {/* Mobile: logo + "Meu espaço" */}
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-line bg-white px-4 lg:hidden">
        <Link to={paths.dashboard}>
          <Logo className="text-[22px]" />
        </Link>
        <Link to={paths.settings} className="text-xs text-muted">
          Meu espaço
        </Link>
      </header>
    </>
  )
}
