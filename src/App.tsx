import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { AppLayout } from './app/layout/AppLayout'
import { paths } from './app/routes'
import { DashboardPage } from './features/dashboard/DashboardPage'
import { ComingSoonPage } from './features/placeholder/ComingSoonPage'

const soon = (title: string, subtitle: string, figmaScreens: string) => (
  <ComingSoonPage title={title} subtitle={subtitle} figmaScreens={figmaScreens} />
)

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: paths.dashboard, element: <DashboardPage /> },
      { path: paths.properties, element: soon('Imóveis', 'Cada imóvel, suas informações e o que precisa de atenção.', '02, 33') },
      { path: paths.property(), element: soon('Detalhes do imóvel', 'Visão geral, financeiro, contrato e ocorrências.', '03') },
      { path: paths.newLease, element: soon('Nova locação', 'Cadastre uma locação completa em quatro etapas simples.', '18 a 22') },
      { path: paths.tenants, element: soon('Inquilinos', 'Pessoas, contratos e locações sempre organizados.', '04') },
      { path: paths.contracts, element: soon('Contratos e documentos', 'Documentos seguros e prazos que não passam despercebidos.', '05, 35') },
      { path: paths.adjustments, element: soon('Reajustes e vencimentos', 'Antecipe prazos e planeje os próximos reajustes.', '14') },
      { path: paths.finance, element: soon('Financeiro', 'Acompanhe seus aluguéis e registre os recebimentos.', '06, 09, 29') },
      { path: paths.newExpense, element: soon('Registrar despesa', 'Organize os custos e mantenha seu saldo atualizado.', '23, 27') },
      { path: paths.charges, element: soon('Cobranças', 'Lembretes cordiais para manter as locações em dia.', '10') },
      { path: paths.charge(), element: soon('Detalhes da cobrança', 'Confira os dados antes de registrar o recebimento.', '07, 30') },
      { path: paths.registerPayment(), element: soon('Registrar recebimento', 'Atualize o pagamento após conferir sua conta.', '08, 31, 32') },
      { path: paths.chargeReminder(), element: soon('Preparar lembrete', 'Revise a mensagem antes de compartilhar com o inquilino.', '11, 12') },
      { path: paths.chargeHistory(), element: soon('Histórico da cobrança', 'Acompanhe as comunicações desta locação.', '13') },
      { path: paths.incidents, element: soon('Ocorrências', 'Acompanhe cada solicitação, do registro à solução.', '15, 34') },
      { path: paths.newIncident, element: soon('Nova ocorrência', 'Registre o problema e organize as próximas providências.', '16, 25') },
      { path: paths.incident(), element: soon('Ocorrência', 'Descrição, evidências e acompanhamento.', '17, 26') },
      { path: paths.settings, element: soon('Configurações', 'Seus dados, preferências e informações de recebimento.', '24') },
      { path: '*', element: <Navigate to={paths.dashboard} replace /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
