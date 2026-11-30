import clsx from 'clsx'

interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return <img src="/Logomarca.svg" alt="Alugent" className={clsx('block h-auto', className)} />
}
