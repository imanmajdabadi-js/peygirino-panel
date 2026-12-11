import { UserPlus, UsersRound } from 'lucide-react'
import type { LeadDashboardData } from '../../hooks'
import { LeadFilters } from '../leads/LeadFilters'
import { LeadForm } from '../leads/LeadForm'
import { LeadList } from '../leads/LeadList'
import { PriorityLeads } from '../leads/PriorityLeads'

export function CustomersView({ dashboard }: { dashboard: LeadDashboardData }) {
  return (
    <div className="soft-enter space-y-5">
      <header className="glass-card p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-700">
              <UsersRound size={16} />
              فرصت‌ها
            </span>
            <h1 className="mt-4 text-2xl font-extrabold text-slate-900">مدیریت فرصت‌های فروش</h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
              فرصت جدید ثبت کن، وضعیت را جلو ببر و فهرست را بر اساس وضعیت یا مسیر ورود فیلتر کن.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span className="font-extrabold text-slate-900">{dashboard.metrics.totalLeads.toLocaleString('fa-IR')}</span> فرصت ثبت شده
          </div>
        </div>
      </header>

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
          <div className="flex items-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50/80 p-4 text-sm font-bold text-indigo-700">
            <UserPlus size={18} />
            ثبت سریع فرصت
          </div>
          <LeadForm onAddLead={dashboard.addLead} />
          <PriorityLeads leads={dashboard.priorityLeads} />
        </aside>
      </section>
    </div>
  )
}
