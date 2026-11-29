import { Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { paths } from '../../app/routes'
import { ButtonLink } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input, Select } from '../../components/ui/Form'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { getPropertySummaries, type PropertySummary } from '../../data/propertySelectors'
import { useDemoData } from '../../data/selectors'
import type { PropertyType } from '../../data/types'
import { today } from '../../lib/demoClock'
import { includesIgnoringCase, pluralize } from '../../lib/text'
import { PropertyCard } from './components/PropertyCard'
import { PROPERTY_TYPE_LABELS } from './labels'

type TypeFilter = PropertyType | 'all'

const PROPERTY_TYPES = Object.keys(PROPERTY_TYPE_LABELS) as PropertyType[]

export function PropertiesPage() {
  const data = useDemoData()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all')

  const summaries = useMemo(() => getPropertySummaries(data, today()), [data])
  const visibleSummaries = summaries.filter(
    (summary) => matchesType(summary, typeFilter) && matchesSearch(summary, search),
  )
  const occupiedCount = summaries.filter((s) => s.occupancy === 'occupied').length
  const vacantCount = summaries.length - occupiedCount

  return (
    <>
      <PageHeader
        title="Imóveis"
        subtitle="Cada imóvel, suas informações e o que precisa de atenção."
        actions={
          <ButtonLink to={paths.newLease}>
            <Plus size={16} /> Nova locação
          </ButtonLink>
        }
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold">{pluralize(summaries.length, 'imóvel', 'imóveis')}</span>
          <StatusBadge tone="success">{pluralize(occupiedCount, 'ocupado', 'ocupados')}</StatusBadge>
          <StatusBadge tone="neutral">{pluralize(vacantCount, 'disponível', 'disponíveis')}</StatusBadge>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <label className="relative flex-1 sm:w-56 sm:flex-none">
            <span className="sr-only">Buscar imóvel</span>
            <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <Input
              type="search"
              placeholder="Buscar imóvel ou inquilino"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="pl-9"
            />
          </label>
          <div className="w-40">
            <Select
              aria-label="Filtrar por tipo"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value as TypeFilter)}
            >
              <option value="all">Todos os tipos</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {PROPERTY_TYPE_LABELS[type]}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      {visibleSummaries.length === 0 ? (
        <Card className="px-5 py-10 text-center text-sm text-muted">Nenhum imóvel encontrado com esses filtros.</Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleSummaries.map((summary) => (
            <PropertyCard key={summary.property.id} summary={summary} />
          ))}
        </div>
      )}
    </>
  )
}

function matchesType({ property }: PropertySummary, typeFilter: TypeFilter): boolean {
  return typeFilter === 'all' || property.type === typeFilter
}

function matchesSearch({ property, tenant }: PropertySummary, search: string): boolean {
  const term = search.trim()
  if (!term) return true
  return [property.name, property.address, tenant?.name ?? ''].some((text) => includesIgnoringCase(text, term))
}
