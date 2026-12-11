import { CalendarCheck, Clock3 } from 'lucide-react'
import type { LeadDashboardData } from '../../hooks'
import { ActivityFeed } from '../dashboard/ActivityFeed'
import { RiskAlerts } from '../dashboard/RiskAlerts'
import { LeadCard } from '../leads/LeadCard'

type FollowUpsViewProps = {
  dashboard: LeadDashboardData
}

export function FollowUpsView({ dashboard }: FollowUpsViewProps) {
  return (
    <div className="soft-enter space-y-5">
      <header className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)]">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#fff7ed] px-3 py-1 text-sm font-bold text-[#c2410c]">
          <CalendarCheck size={16} />
          پیگیری‌ها
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-[#101828]">
          صف پیگیری امروز
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#667085]">
          این بخش فرصت‌هایی را نشان می‌دهد که هنوز باز هستند و بر اساس اولویت
          باید سریع‌تر بررسی شوند.
        </p>
      </header>

      <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
            <div className="flex items-center gap-2">
              <Clock3 className="text-[#f59e0b]" size={20} />
              <h2 className="font-bold text-[#101828]">کارهای در انتظار</h2>
            </div>
            <p className="mt-2 text-sm text-[#667085]">
              با تغییر وضعیت هر کارت، آخرین فعالیت‌ها هم به‌روزرسانی می‌شود.
            </p>
          </div>

          {dashboard.followUpLeads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              onStatusChange={dashboard.updateLeadStatus}
            />
          ))}
        </div>

        <aside className="space-y-4">
          <RiskAlerts leads={dashboard.riskLeads} />
          <ActivityFeed activities={dashboard.activities} />
        </aside>
      </section>
    </div>
  )
}
