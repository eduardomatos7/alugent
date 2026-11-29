import { ArrowLeft } from 'lucide-react'
import { ButtonLink } from './Button'

interface BackLinkProps {
  to: string
  label: string
}

export function BackLink({ to, label }: BackLinkProps) {
  return (
    <ButtonLink to={to} variant="secondary" size="sm" className="mb-6">
      <ArrowLeft size={14} /> {label}
    </ButtonLink>
  )
}
