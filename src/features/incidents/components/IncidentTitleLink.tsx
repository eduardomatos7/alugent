import { Link } from 'react-router-dom'
import { paths } from '../../../app/routes'
import type { Incident } from '../../../data/types'

export function IncidentTitleLink({ incident }: { incident: Pick<Incident, 'id' | 'title' | 'code'> }) {
  return (
    <Link to={paths.incident(incident.id)} className="group block">
      <span className="font-bold group-hover:underline">{incident.title}</span>
      <span className="block text-[11px] font-normal text-muted">{incident.code}</span>
    </Link>
  )
}
