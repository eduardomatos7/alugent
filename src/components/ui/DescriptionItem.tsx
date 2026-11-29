import type { ReactNode } from 'react'

interface DescriptionItemProps {
  label: string
  value: ReactNode
}

export function DescriptionItem({ label, value }: DescriptionItemProps) {
  return (
    <div>
      <dt className="text-[10px] font-bold tracking-wider text-muted uppercase">{label}</dt>
      <dd className="mt-1 text-[13px] font-bold">{value}</dd>
    </div>
  )
}
