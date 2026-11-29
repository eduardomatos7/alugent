import { useState, type FormEvent } from 'react'
import { Button } from '../../../components/ui/Button'
import { Card } from '../../../components/ui/Card'
import { Field, Input, Select, Textarea } from '../../../components/ui/Form'
import { useDemoStore } from '../../../data/store'
import type { Incident, IncidentStatus } from '../../../data/types'
import { formatDateOrDateTime } from '../../../lib/format'
import { INCIDENT_STATUS } from '../labels'
import { suggestNextStep } from '../nextSteps'

const STATUSES = Object.keys(INCIDENT_STATUS) as IncidentStatus[]

export function IncidentFollowUp({ incident }: { incident: Incident }) {
  const addIncidentUpdate = useDemoStore((s) => s.addIncidentUpdate)
  const nextStep = suggestNextStep(incident.status)

  function applySuggestedStep() {
    if (!nextStep) return
    addIncidentUpdate({
      incidentId: incident.id,
      title: nextStep.updateTitle,
      description: nextStep.updateDescription,
      status: nextStep.nextStatus,
    })
  }

  return (
    <Card className="p-5">
      <h2 className="text-[15px] font-bold">Acompanhamento</h2>

      <ol className="mt-4 border-l-2 border-brand-soft pl-4">
        {incident.updates.map((update) => (
          <li key={update.id} className="relative pb-4 last:pb-0">
            <span className="absolute top-1 -left-[21px] size-2.5 rounded-full bg-brand" />
            <p className="text-[11px] text-muted">{formatDateOrDateTime(update.date)}</p>
            <p className="text-[13px] font-bold">{update.title}</p>
            <p className="text-xs text-muted">{update.description}</p>
          </li>
        ))}
      </ol>

      {nextStep ? (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-[13px] font-bold">Próxima providência</p>
          <p className="mt-1 text-xs text-muted">{nextStep.guidance}</p>
          <Button onClick={applySuggestedStep} className="mt-3 w-full">
            {nextStep.actionLabel}
          </Button>
          <p className="mt-2 text-[11px] text-muted">A atualização será adicionada ao histórico.</p>
        </div>
      ) : (
        <p className="mt-5 border-t border-line pt-4 text-xs font-bold text-brand-dark">
          Ocorrência encerrada. O histórico fica disponível para consultas futuras.
        </p>
      )}

      <CustomUpdateForm key={incident.status} incident={incident} />
    </Card>
  )
}

function CustomUpdateForm({ incident }: { incident: Incident }) {
  const addIncidentUpdate = useDemoStore((s) => s.addIncidentUpdate)
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<IncidentStatus>(incident.status)

  const isValid = title.trim() !== '' && description.trim() !== ''

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!isValid) return
    addIncidentUpdate({ incidentId: incident.id, title: title.trim(), description: description.trim(), status })
    setTitle('')
    setDescription('')
    setOpen(false)
  }

  if (!open) {
    return (
      <Button variant="ghost" onClick={() => setOpen(true)} className="mt-4">
        + Registrar outra providência
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3 border-t border-line pt-4">
      <Field label="Providência" htmlFor="update-title">
        <Input
          id="update-title"
          required
          placeholder="Ex.: Encanador visitou o imóvel"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </Field>
      <Field label="Detalhes" htmlFor="update-description">
        <Textarea
          id="update-description"
          required
          rows={2}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </Field>
      <Field label="Status" htmlFor="update-status">
        <Select id="update-status" value={status} onChange={(event) => setStatus(event.target.value as IncidentStatus)}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {INCIDENT_STATUS[s].label}
            </option>
          ))}
        </Select>
      </Field>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={!isValid}>
          Adicionar ao histórico
        </Button>
        <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}
