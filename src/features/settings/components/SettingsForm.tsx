import { useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Notice } from '../../../components/ui/Notice'

interface SettingsFormProps {
  title: string
  description?: string
  canSave: boolean
  onSave: () => void
  children: ReactNode
}

export function SettingsForm({ title, description, canSave, onSave, children }: SettingsFormProps) {
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!canSave) return
    onSave()
    setSaved(true)
  }

  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-bold">{title}</h2>
      {description && <p className="mt-0.5 text-xs text-muted">{description}</p>}
      <form onSubmit={handleSubmit} onChange={() => setSaved(false)} className="mt-5 space-y-4">
        {children}
        {saved && <Notice title="Alterações salvas." withCheck />}
        <div className="flex justify-end">
          <Button type="submit" disabled={!canSave}>
            Salvar alterações
          </Button>
        </div>
      </form>
    </Card>
  )
}
