import { useLeadDashboard } from '../hooks'
import { CustomersView } from './views/CustomersView'
import { DashboardHome } from './views/DashboardHome'
import { FollowUpsView } from './views/FollowUpsView'
import { ReportsView } from './views/ReportsView'
import { SettingsView } from './views/SettingsView'

export function LeadDashboard() {
  const dashboard = useLeadDashboard()

  if (dashboard.activeView === 'customers') {
    return <CustomersView dashboard={dashboard} />
  }

  if (dashboard.activeView === 'followups') {
    return <FollowUpsView dashboard={dashboard} />
  }

  if (dashboard.activeView === 'reports') {
    return <ReportsView dashboard={dashboard} />
  }

  if (dashboard.activeView === 'settings') {
    return <SettingsView />
  }

  return <DashboardHome dashboard={dashboard} />
}
