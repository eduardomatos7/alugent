import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { AppLayout } from './app/layout/AppLayout'
import { paths } from './app/routes'
import { ChargeDetailsPage } from './features/charges/ChargeDetailsPage'
import { ChargeHistoryPage } from './features/charges/ChargeHistoryPage'
import { ChargeReminderPage } from './features/charges/ChargeReminderPage'
import { ChargesPage } from './features/charges/ChargesPage'
import { RegisterPaymentPage } from './features/charges/RegisterPaymentPage'
import { DashboardPage } from './features/dashboard/DashboardPage'
import { FinancePage } from './features/finance/FinancePage'
import { ComingSoonPage } from './features/placeholder/ComingSoonPage'

const soon = (title: string, subtitle: string, figmaScreens: string) => (
  <ComingSoonPage title={title} subtitle={subtitle} figmaScreens={figmaScreens} />
)

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: paths.dashboard, element: <DashboardPage /> },
      {
        path: paths.properties,
        element: soon('Imóveis', 'Cada imóvel, suas informações e o que precisa de atenção.', '02, 33'),
      },
      {
        path: paths.property(),
        element: soon('Detalhes do imóvel', 'Visão geral, financeiro, contrato e ocorrências.', '03'),
      },
      {
        path: paths.newLease,
        element: soon('Nova locação', 'Cadastre uma locação completa em quatro etapas simples.', '18 a 22'),
      },
      { path: paths.tenants, element: soon('Inquilinos', 'Pessoas, contratos e locações sempre organizados.', '04') },
      {
        path: paths.contracts,
        element: soon('Contratos e documentos', 'Documentos seguros e prazos que não passam despercebidos.', '05, 35'),
      },
      {
        path: paths.adjustments,
        element: soon('Reajustes e vencimentos', 'Antecipe prazos e planeje os próximos reajustes.', '14'),
      },
      { path: paths.finance, element: <FinancePage /> },
      {
        path: paths.newExpense,
        element: soon('Registrar despesa', 'Organize os custos e mantenha seu saldo atualizado.', '23, 27'),
      },
      { path: paths.charges, element: <ChargesPage /> },
      { path: paths.charge(), element: <ChargeDetailsPage /> },
      { path: paths.registerPayment(), element: <RegisterPaymentPage /> },
      { path: paths.chargeReminder(), element: <ChargeReminderPage /> },
      { path: paths.chargeHistory(), element: <ChargeHistoryPage /> },
      {
        path: paths.incidents,
        element: soon('Ocorrências', 'Acompanhe cada solicitação, do registro à solução.', '15, 34'),
      },
      {
        path: paths.newIncident,
        element: soon('Nova ocorrência', 'Registre o problema e organize as próximas providências.', '16, 25'),
      },
      { path: paths.incident(), element: soon('Ocorrência', 'Descrição, evidências e acompanhamento.', '17, 26') },
      {
        path: paths.settings,
        element: soon('Configurações', 'Seus dados, preferências e informações de recebimento.', '24'),
      },
      { path: '*', element: <Navigate to={paths.dashboard} replace /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
