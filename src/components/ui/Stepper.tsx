import clsx from 'clsx'

interface StepperProps {
  steps: string[]
  currentIndex: number
}

export function Stepper({ steps, currentIndex }: StepperProps) {
  return (
    <ol className="mb-6 grid gap-3" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((step, index) => {
        const reached = index <= currentIndex
        return (
          <li key={step} aria-current={index === currentIndex ? 'step' : undefined}>
            <span className={clsx('block h-1 rounded-full', reached ? 'bg-brand' : 'bg-line')} />
            <span
              className={clsx(
                'mt-2 block truncate text-[11px]',
                index === currentIndex ? 'font-bold text-brand-dark' : reached ? 'text-ink' : 'text-muted',
              )}
            >
              {index < currentIndex ? '✓' : index + 1} · {step}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
