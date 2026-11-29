import { Sparkles } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { paths } from '../../app/routes'
import { Button, ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Field, Input, Select, Textarea } from '../../components/ui/Form'
import { PageHeader } from '../../components/ui/PageHeader'
import { findCurrentTenant } from '../../data/incidentSelectors'
import { useDemoData } from '../../data/selectors'
import { useDemoStore } from '../../data/store'
import type { IncidentPriority, IncidentStatus } from '../../data/types'
import { EXAMPLE_PHOTO_URL, PhotoPicker } from './components/PhotoPicker'
import { INCIDENT_PRIORITY, INCIDENT_STATUS } from './labels'
import type { IncidentCreatedState } from './navigationState'

const PROPERTY_PARAM = 'imovel'
const PRIORITIES = Object.keys(INCIDENT_PRIORITY) as IncidentPriority[]
const INITIAL_STATUSES: IncidentStatus[] = ['triage', 'in_progress', 'waiting']
const HOW_IT_WORKS = ['Descreva o problema', 'Inclua evidências', 'Registre cada providência']

const DEMO_EXAMPLE = {
  propertyId: 'prop-apto-302',
  title: 'Infiltração na cozinha',
  description:
    'Mancha de umidade na parede da cozinha, próxima à pia. A inquilina percebeu o problema após a chuva de ontem.',
  priority: 'high' as IncidentPriority,
}

export function NewIncidentPage() {
  const data = useDemoData()
  const navigate = useNavigate()
  const addIncident = useDemoStore((s) => s.addIncident)
  const [searchParams] = useSearchParams()

  const [propertyId, setPropertyId] = useState(searchParams.get(PROPERTY_PARAM) ?? data.properties[0].id)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<IncidentPriority>('medium')
  const [status, setStatus] = useState<IncidentStatus>('triage')
  const [photoUrls, setPhotoUrls] = useState<string[]>([])

  const property = data.properties.find((p) => p.id === propertyId)
  const tenant = findCurrentTenant(data, propertyId)
  const isValid = title.trim() !== '' && description.trim() !== '' && property !== undefined

  function fillDemoExample() {
    setPropertyId(DEMO_EXAMPLE.propertyId)
    setTitle(DEMO_EXAMPLE.title)
    setDescription(DEMO_EXAMPLE.description)
    setPriority(DEMO_EXAMPLE.priority)
    setPhotoUrls([EXAMPLE_PHOTO_URL])
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!isValid) return
    const incident = addIncident({
      propertyId,
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      photoUrls,
    })
    const state: IncidentCreatedState = { created: true }
    navigate(paths.incident(incident.id), { state })
  }

  return (
    <>
      <PageHeader
        title="Nova ocorrência"
        subtitle="Registre o problema e organize as próximas providências."
        actions={
          <Button variant="secondary" onClick={fillDemoExample}>
            <Sparkles size={15} /> Usar exemplo da demonstração
          </Button>
        }
      />

      <div className="grid items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card className="p-5">
          <h2 className="text-[15px] font-bold">Detalhes do problema</h2>
          <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Imóvel" htmlFor="property" className="sm:col-span-2">
              <Select id="property" value={propertyId} onChange={(event) => setPropertyId(event.target.value)}>
                {data.properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.building ? `${p.name} · ${p.building}` : p.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Título" htmlFor="title" className="sm:col-span-2">
              <Input
                id="title"
                required
                placeholder="Ex.: Vazamento no banheiro"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </Field>
            <Field label="Descrição" htmlFor="description" className="sm:col-span-2">
              <Textarea
                id="description"
                required
                rows={3}
                placeholder="O que aconteceu, onde e desde quando."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </Field>
            <Field label="Prioridade" htmlFor="priority">
              <Select
                id="priority"
                value={priority}
                onChange={(event) => setPriority(event.target.value as IncidentPriority)}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {INCIDENT_PRIORITY[p].label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Status inicial" htmlFor="status">
              <Select id="status" value={status} onChange={(event) => setStatus(event.target.value as IncidentStatus)}>
                {INITIAL_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {INCIDENT_STATUS[s].label}
                  </option>
                ))}
              </Select>
            </Field>
            <div className="sm:col-span-2">
              <p className="mb-1.5 text-xs font-bold">Fotografias e documentos</p>
              <PhotoPicker photoUrls={photoUrls} onChange={setPhotoUrls} />
            </div>
            <div className="flex justify-between gap-2 sm:col-span-2">
              <ButtonLink to={paths.incidents} variant="secondary">
                Cancelar
              </ButtonLink>
              <Button type="submit" disabled={!isValid}>
                Criar ocorrência
              </Button>
            </div>
          </form>
        </Card>

        <Card className="p-5">
          <h2 className="text-[15px] font-bold">{property?.name}</h2>
          <p className="mt-0.5 text-xs text-muted">{tenant ? `Inquilino: ${tenant.name}` : 'Imóvel sem inquilino'}</p>
          <h3 className="mt-5 border-t border-line pt-4 text-[13px] font-bold">Como funciona</h3>
          <ol className="mt-2 space-y-1.5 text-xs text-muted">
            {HOW_IT_WORKS.map((step, index) => (
              <li key={step}>
                {index + 1}. {step}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[11px] text-muted">
            Demonstração com dados fictícios. Nenhum prestador é contratado pela plataforma.
          </p>
        </Card>
      </div>
    </>
  )
}
