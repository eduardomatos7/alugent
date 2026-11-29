import clsx from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md'

const variantClasses: Record<Variant, string> = {
  primary: 'bg-brand text-ink hover:brightness-95 font-bold',
  secondary: 'bg-white text-ink border border-line hover:bg-surface font-semibold',
  ghost: 'text-brand-dark hover:underline font-bold',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
}

function classesFor(variant: Variant, size: Size, className?: string) {
  return clsx(
    'inline-flex items-center justify-center gap-1.5 rounded-lg whitespace-nowrap transition',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark',
    'disabled:cursor-not-allowed disabled:opacity-50',
    variant !== 'ghost' && sizeClasses[size],
    variant === 'ghost' && 'text-xs',
    variantClasses[variant],
    className,
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

export function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonProps) {
  return <button type="button" className={classesFor(variant, size, className)} {...props} />
}

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: Variant
  size?: Size
  className?: string
}

export function ButtonLink({ to, children, variant = 'primary', size = 'md', className }: ButtonLinkProps) {
  return (
    <Link to={to} className={classesFor(variant, size, className)}>
      {children}
    </Link>
  )
}
