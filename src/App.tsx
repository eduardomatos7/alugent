import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import { AppLayout } from './app/layout/AppLayout'
import { paths } from './app/routes'
import { AdjustmentsPage } from './features/adjustments/AdjustmentsPage'
import { ChargeDetailsPage } from './features/charges/ChargeDetailsPage'
import { ContractDetailsPage } from './features/contracts/ContractDetailsPage'
import { ContractsPage } from './features/contracts/ContractsPage'
import { ChargeHistoryPage } from './features/charges/ChargeHistoryPage'
import { ChargeReminderPage } from './features/charges/ChargeReminderPage'
import { ChargesPage } from './features/charges/ChargesPage'
import { RegisterPaymentPage } from './features/charges/RegisterPaymentPage'
import { DashboardPage } from './features/dashboard/DashboardPage'
import { FinancePage } from './features/finance/FinancePage'
import { IncidentDetailsPage } from './features/incidents/IncidentDetailsPage'
import { IncidentsPage } from './features/incidents/IncidentsPage'
import { NewIncidentPage } from './features/incidents/NewIncidentPage'
import { LeaseCreatedPage } from './features/leases/LeaseCreatedPage'
import { NewLeasePage } from './features/leases/NewLeasePage'
import { ComingSoonPage } from './features/placeholder/ComingSoonPage'
import { PropertiesPage } from './features/properties/PropertiesPage'
import { PropertyDetailsPage } from './features/properties/PropertyDetailsPage'
import { TenantsPage } from './features/tenants/TenantsPage'

const soon = (title: string, subtitle: string, figmaScreens: string) => (
  <ComingSoonPage title={title} subtitle={subtitle} figmaScreens={figmaScreens} />
)

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: paths.dashboard, element: <DashboardPage /> },
      { path: paths.properties, element: <PropertiesPage /> },
      { path: paths.property(), element: <PropertyDetailsPage /> },
      { path: paths.newLease, element: <NewLeasePage /> },
      { path: paths.leaseCreated(), element: <LeaseCreatedPage /> },
      { path: paths.tenants, element: <TenantsPage /> },
      { path: paths.contracts, element: <ContractsPage /> },
      { path: paths.adjustments, element: <AdjustmentsPage /> },
      { path: paths.contract(), element: <ContractDetailsPage /> },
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
      { path: paths.incidents, element: <IncidentsPage /> },
      { path: paths.newIncident, element: <NewIncidentPage /> },
      { path: paths.incident(), element: <IncidentDetailsPage /> },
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
