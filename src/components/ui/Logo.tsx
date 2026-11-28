import clsx from 'clsx'

interface LogoProps {
  className?: string
}

/** Wordmark "alugent." with the green brand dot. */
export function Logo({ className }: LogoProps) {
  return (
    <span className={clsx('text-[26px] font-extrabold leading-none tracking-tight text-ink', className)}>
      alugent<span className="text-brand">.</span>
    </span>
  )
}
