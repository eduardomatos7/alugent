import clsx from 'clsx'
import { Link } from 'react-router-dom'

export interface TabItem<T extends string> {
  id: T
  label: string
  href: string
}

interface TabsProps<T extends string> {
  items: TabItem<T>[]
  activeId: T
  ariaLabel: string
}

export function Tabs<T extends string>({ items, activeId, ariaLabel }: TabsProps<T>) {
  return (
    <nav aria-label={ariaLabel} className="mb-5 flex gap-6 overflow-x-auto overflow-y-hidden border-b border-line">
      {items.map((item) => {
        const active = item.id === activeId
        return (
          <Link
            key={item.id}
            to={item.href}
            replace
            aria-current={active ? 'page' : undefined}
            className={clsx(
              '-mb-px border-b-2 pb-2.5 text-[13px] whitespace-nowrap transition',
              active ? 'border-brand font-bold text-brand-dark' : 'border-transparent text-muted hover:text-ink',
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
