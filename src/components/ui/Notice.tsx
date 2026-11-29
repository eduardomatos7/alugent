import clsx from 'clsx'
import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

interface NoticeProps {
  title?: string
  children?: ReactNode
  withCheck?: boolean
  action?: ReactNode
  className?: string
}

export function Notice({ title, children, withCheck, action, className }: NoticeProps) {
  return (
    <div
      className={clsx(
        'flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-soft px-4 py-3 text-xs text-ink',
        className,
      )}
    >
      <div>
        {title && (
          <p className="flex items-center gap-1.5 text-[13px] font-bold text-brand-dark">
            {withCheck && <Check size={15} strokeWidth={3} />}
            {title}
          </p>
        )}
        {children && <div className={clsx(title && 'mt-1', 'text-muted')}>{children}</div>}
      </div>
      {action}
    </div>
  )
}
