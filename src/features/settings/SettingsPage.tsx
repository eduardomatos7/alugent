import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useResetDemo } from '../../app/useResetDemo'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { Tabs, type TabItem } from '../../components/ui/Tabs'
import { NotificationsTab } from './tabs/NotificationsTab'
import { PaymentTab } from './tabs/PaymentTab'
import { ProfileTab } from './tabs/ProfileTab'

type SettingsTab = 'profile' | 'payment' | 'notifications'

const TAB_PARAM = 'aba'

const TABS: { id: SettingsTab; label: string; slug: string }[] = [
  { id: 'profile', label: 'Perfil', slug: 'perfil' },
  { id: 'payment', label: 'Recebimento', slug: 'recebimento' },
  { id: 'notifications', label: 'Notificações', slug: 'notificacoes' },
]

export function SettingsPage() {
  const [searchParams] = useSearchParams()
  const [resetCount, setResetCount] = useState(0)
  const confirmReset = useResetDemo(() => setResetCount((count) => count + 1))

  const activeTab = TABS.find((tab) => tab.slug === searchParams.get(TAB_PARAM))?.id ?? 'profile'
  const tabItems: TabItem<SettingsTab>[] = TABS.map((tab) => ({ ...tab, href: `?${TAB_PARAM}=${tab.slug}` }))

  return (
    <>
      <PageHeader title="Configurações" subtitle="Seus dados, preferências e informações de recebimento." />
      <Tabs items={tabItems} activeId={activeTab} ariaLabel="Seções das configurações" />

      <div key={`${activeTab}-${resetCount}`} className="max-w-4xl">
        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'payment' && <PaymentTab />}
        {activeTab === 'notifications' && <NotificationsTab />}
      </div>

      <Card className="mt-8 flex max-w-4xl flex-wrap items-center justify-between gap-4 p-5">
        <div>
          <h2 className="text-[15px] font-bold">Ambiente de demonstração</h2>
          <p className="mt-0.5 text-xs text-muted">
            Dados fictícios para apresentar a experiência do proprietário. Reinicie antes de cada apresentação.
          </p>
        </div>
        <Button variant="secondary" onClick={confirmReset}>
          Reiniciar demonstração
        </Button>
      </Card>
    </>
  )
}
