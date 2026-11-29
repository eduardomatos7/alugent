import clsx from 'clsx'
import type { ReactNode } from 'react'

interface TableProps {
  headers: string[]
  children: ReactNode
}

export function Table({ headers, children }: TableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white">
      <table className="w-full min-w-[600px] text-left text-[13px]">
        <thead className="bg-surface text-[10px] font-bold tracking-wider text-muted uppercase">
          <tr>
            {headers.map((header, index) => (
              <th key={`${header}-${index}`} className="px-5 py-3">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

interface TableRowProps {
  children: ReactNode
  selected?: boolean
}

export function TableRow({ children, selected }: TableRowProps) {
  return <tr className={clsx('border-t border-line', selected && 'bg-brand-soft/60')}>{children}</tr>
}

interface TableCellProps {
  children?: ReactNode
  className?: string
}

export function TableCell({ children, className }: TableCellProps) {
  return <td className={clsx('px-5 py-3.5', className)}>{children}</td>
}
