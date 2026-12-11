import { UserPlus, UsersRound } from 'lucide-react'
import type { LeadDashboardData } from '../../hooks'
import { LeadFilters } from '../leads/LeadFilters'
import { LeadForm } from '../leads/LeadForm'
import { LeadList } from '../leads/LeadList'
import { PriorityLeads } from '../leads/PriorityLeads'

type CustomersViewProps = {
  dashboard: LeadDashboardData
}

export function CustomersView({ dashboard }: CustomersViewProps) {
  return (
    <div className="soft-enter space-y-5">
      <header className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#eff6ff] px-3 py-1 text-sm font-bold text-[#1d4ed8]">
              <UsersRound size={16} />
              مشتری‌ها
            </span>
            <h1 className="mt-4 text-2xl font-extrabold text-[#101828]">
              مدیریت فرصت‌های فروش
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[#667085]">
              اینجا می‌توانی فرصت جدید ثبت کنی، وضعیت مشتری‌ها را تغییر بدهی و
              لیست را بر اساس وضعیت یا مسیر ورود مرتب کنی.
            </p>
          </div>

          <div className="rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] px-4 py-3 text-sm text-[#475467]">
            <span className="font-bold text-[#101828]">
              {dashboard.metrics.totalLeads}
            </span>{' '}
            فرصت ثبت شده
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
            onResetFilters={dashboard.resetFilters}
            onStatusChange={dashboard.updateLeadStatus}
          />
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-4 text-sm leading-7 text-[#475467]">
            <div className="mb-2 flex items-center gap-2 font-bold text-[#1d4ed8]">
              <UserPlus size={18} />
              ثبت سریع فرصت
            </div>
            اطلاعات را کوتاه و تمیز وارد کن؛ بعداً از همین کارت‌ها می‌توانی
            وضعیت فروش را جلو ببری.
          </div>
          <LeadForm onAddLead={dashboard.addLead} />
          <PriorityLeads leads={dashboard.priorityLeads} />
        </aside>
      </section>
    </div>
  )
}
