import { Hammer } from 'lucide-react'
import { paths } from '../../app/routes'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'

interface ComingSoonPageProps {
  title: string
  subtitle: string
  /** Figma frames this page will implement, e.g. "02, 03, 33". */
  figmaScreens: string
}

/** Temporary page for sections that are not built yet. */
export function ComingSoonPage({ title, subtitle, figmaScreens }: ComingSoonPageProps) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <Card className="flex flex-col items-center px-6 py-14 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand-dark">
          <Hammer size={22} />
        </span>
        <h2 className="mt-4 text-base font-bold">Esta área está em construção</h2>
        <p className="mt-1 max-w-sm text-sm text-muted">Telas do Figma previstas: {figmaScreens}.</p>
        <ButtonLink to={paths.dashboard} variant="secondary" className="mt-6">
          Voltar para a visão geral
        </ButtonLink>
      </Card>
    </>
  )
}
