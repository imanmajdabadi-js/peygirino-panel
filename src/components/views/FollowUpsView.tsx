import { CalendarCheck, Clock3 } from 'lucide-react'
import type { LeadDashboardData } from '../../hooks'
import { ActivityFeed } from '../dashboard/ActivityFeed'
import { RiskAlerts } from '../dashboard/RiskAlerts'
import { LeadCard } from '../leads/LeadCard'

export function FollowUpsView({ dashboard }: { dashboard: LeadDashboardData }) {
  return (
    <div className="soft-enter space-y-5">
      <header className="glass-card p-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">
          <CalendarCheck size={16} />
          پیگیری‌ها
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">صف پیگیری</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
          فرصت‌های باز به ترتیب زمان پیگیری. موارد عقب‌افتاده و امروز در بالا دیده می‌شوند.
        </p>
      </header>

      <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="glass-card flex items-center gap-2 p-4">
            <Clock3 className="text-amber-500" size={20} />
            <h2 className="font-bold text-slate-900">کارهای در انتظار</h2>
          </div>
          {dashboard.followUpLeads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} now={dashboard.now} onStatusChange={dashboard.updateLeadStatus} />
          ))}
        </div>

        <aside className="space-y-4">
          <RiskAlerts leads={dashboard.riskLeads} />
          <ActivityFeed activities={dashboard.activities} now={dashboard.now} />
        </aside>
      </section>
    </div>
  )
}
