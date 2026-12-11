import { useLeadDashboard } from '../hooks'
import { CustomersView } from './views/CustomersView'
import { DashboardHome } from './views/DashboardHome'
import { FollowUpsView } from './views/FollowUpsView'
import { ReportsView } from './views/ReportsView'
import { SettingsView } from './views/SettingsView'

export function LeadDashboard() {
  const dashboard = useLeadDashboard()

  switch (dashboard.activeView) {
    case 'customers':
      return <CustomersView dashboard={dashboard} />
    case 'followups':
      return <FollowUpsView dashboard={dashboard} />
    case 'reports':
      return <ReportsView dashboard={dashboard} />
    case 'settings':
      return <SettingsView />
    default:
      return <DashboardHome dashboard={dashboard} />
  }
}
