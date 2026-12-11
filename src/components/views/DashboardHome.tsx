import type { LeadDashboardData } from '../../hooks'
import { ActivityFeed } from '../dashboard/ActivityFeed'
import { DashboardHeader } from '../dashboard/DashboardHeader'
import { FollowUpQueue } from '../dashboard/FollowUpQueue'
import { PipelineOverview } from '../dashboard/PipelineOverview'
import { RiskAlerts } from '../dashboard/RiskAlerts'
import { SourceBreakdown } from '../dashboard/SourceBreakdown'
import { LeadFilters } from '../leads/LeadFilters'
import { LeadForm } from '../leads/LeadForm'
import { LeadList } from '../leads/LeadList'
import { PriorityLeads } from '../leads/PriorityLeads'
import { SummaryCards } from '../summary/SummaryCards'

export function DashboardHome({ dashboard }: { dashboard: LeadDashboardData }) {
  return (
    <div className="soft-enter space-y-5">
      <DashboardHeader
        onAddLeadClick={() => dashboard.setActiveView('customers')}
        onFollowUpsClick={() => dashboard.setActiveView('followups')}
      />
      <SummaryCards metrics={dashboard.metrics} />

      <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <PipelineOverview items={dashboard.pipelineItems} />
        <div className="space-y-5">
          <SourceBreakdown items={dashboard.sourceItems} />
          <RiskAlerts leads={dashboard.riskLeads} />
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <LeadFilters
            hasActiveFilters={dashboard.hasActiveFilters}
            resultCount={dashboard.filteredLeads.length}
            search={dashboard.search}
            sourceFilter={dashboard.sourceFilter}
            statusFilter={dashboard.statusFilter}
            totalCount={dashboard.metrics.totalLeads}
            onReset={dashboard.resetFilters}
            onSearchChange={dashboard.setSearch}
            onSourceChange={dashboard.setSourceFilter}
            onStatusChange={dashboard.setStatusFilter}
          />
          <LeadList
            hasActiveFilters={dashboard.hasActiveFilters}
            leads={dashboard.filteredLeads}
            now={dashboard.now}
            onResetFilters={dashboard.resetFilters}
            onStatusChange={dashboard.updateLeadStatus}
          />
        </div>

        <aside className="space-y-4">
          <ActivityFeed activities={dashboard.activities} now={dashboard.now} />
          <FollowUpQueue leads={dashboard.followUpLeads} now={dashboard.now} />
          <LeadForm onAddLead={dashboard.addLead} />
          <PriorityLeads leads={dashboard.priorityLeads} />
        </aside>
      </section>
    </div>
  )
}
