import { Plus } from 'lucide-react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { paths } from '../../app/routes'
import { BackLink } from '../../components/ui/BackLink'
import { ButtonLink } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { Tabs, type TabItem } from '../../components/ui/Tabs'
import { OCCUPANCY } from './labels'
import { ContractTab } from './tabs/ContractTab'
import { FinanceTab } from './tabs/FinanceTab'
import { IncidentsTab } from './tabs/IncidentsTab'
import { OverviewTab } from './tabs/OverviewTab'
import { usePropertyDetails } from './usePropertyDetails'

type PropertyTab = 'overview' | 'finance' | 'contract' | 'incidents'

const TAB_PARAM = 'aba'

const TABS: { id: PropertyTab; label: string; slug: string }[] = [
  { id: 'overview', label: 'Visão geral', slug: 'visao-geral' },
  { id: 'finance', label: 'Financeiro', slug: 'financeiro' },
  { id: 'contract', label: 'Contrato e documentos', slug: 'contrato' },
  { id: 'incidents', label: 'Ocorrências', slug: 'ocorrencias' },
]

export function PropertyDetailsPage() {
  const details = usePropertyDetails()
  const [searchParams] = useSearchParams()
  if (!details) return <Navigate to={paths.properties} replace />

  const activeTab = TABS.find((tab) => tab.slug === searchParams.get(TAB_PARAM))?.id ?? 'overview'
  const tabItems: TabItem<PropertyTab>[] = TABS.map((tab) => ({ ...tab, href: `?${TAB_PARAM}=${tab.slug}` }))
  const { property, occupancy } = details
  const occupancyBadge = OCCUPANCY[occupancy]
  const location = [property.building, property.address, property.city].filter(Boolean).join(' · ')

  return (
    <>
      <PageHeader
        title={property.name}
        subtitle={location}
        actions={
          <>
            <StatusBadge tone={occupancyBadge.tone}>{occupancyBadge.label}</StatusBadge>
            <ButtonLink to={paths.newIncidentFor(property.id)}>
              <Plus size={16} /> Registrar ocorrência
            </ButtonLink>
          </>
        }
      />
      <BackLink to={paths.properties} label="Voltar aos imóveis" />

      <Tabs items={tabItems} activeId={activeTab} ariaLabel="Seções do imóvel" />

      {activeTab === 'overview' && <OverviewTab details={details} />}
      {activeTab === 'finance' && <FinanceTab details={details} />}
      {activeTab === 'contract' && <ContractTab details={details} />}
      {activeTab === 'incidents' && <IncidentsTab details={details} />}
    </>
  )
}
