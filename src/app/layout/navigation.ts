import {
  CreditCard,
  FileText,
  Home,
  LayoutGrid,
  MessageCircle,
  Settings,
  Users,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { paths } from '../routes'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  showIncidentCount?: boolean
}

export const sidebarItems: NavItem[] = [
  { label: 'Visão geral', path: paths.dashboard, icon: LayoutGrid },
  { label: 'Imóveis', path: paths.properties, icon: Home },
  { label: 'Inquilinos', path: paths.tenants, icon: Users },
  { label: 'Contratos e documentos', path: paths.contracts, icon: FileText },
  { label: 'Financeiro', path: paths.finance, icon: CreditCard },
  { label: 'Cobranças', path: paths.charges, icon: MessageCircle },
  { label: 'Ocorrências', path: paths.incidents, icon: Wrench, showIncidentCount: true },
  { label: 'Configurações', path: paths.settings, icon: Settings },
]

export const mobileTabs: NavItem[] = [
  { label: 'Visão geral', path: paths.dashboard, icon: LayoutGrid },
  { label: 'Financeiro', path: paths.finance, icon: CreditCard },
  { label: 'Cobrança', path: paths.charges, icon: MessageCircle },
]

export function findSection(pathname: string): NavItem {
  const match = sidebarItems
    .filter((item) => item.path !== paths.dashboard)
    .find((item) => pathname === item.path || pathname.startsWith(`${item.path}/`))
  if (match) return match
  if (pathname.startsWith('/locacoes')) return sidebarItems[1]
  return sidebarItems[0]
}
