import clsx from 'clsx'
import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: ReactNode
  hint?: ReactNode
  highlight?: boolean
}

export function StatCard({ label, value, hint, highlight }: StatCardProps) {
  return (
    <div className="rounded-xl border border-line bg-white px-5 py-4">
      <p className="text-xs text-muted">{label}</p>
      <p className={clsx('mt-1.5 text-2xl font-extrabold tracking-tight', highlight ? 'text-brand-dark' : 'text-ink')}>
        {value}
      </p>
      {hint && <p className="mt-1 text-[11px] text-muted">{hint}</p>}
    </div>
  )
}
