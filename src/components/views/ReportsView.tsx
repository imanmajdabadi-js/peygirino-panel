import { BarChart3, TrendingUp, Trophy } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { LeadDashboardData } from '../../hooks'
import { formatPrice } from '../../utils'
import { PipelineOverview } from '../dashboard/PipelineOverview'
import { SourceBreakdown } from '../dashboard/SourceBreakdown'
import { SummaryCards } from '../summary/SummaryCards'

export function ReportsView({ dashboard }: { dashboard: LeadDashboardData }) {
  const conversionRate =
    dashboard.metrics.totalLeads === 0
      ? 0
      : Math.round((dashboard.wonLeads.length / dashboard.metrics.totalLeads) * 100)
  const wonValue = dashboard.wonLeads.reduce((sum, lead) => sum + lead.value, 0)

  return (
    <div className="soft-enter space-y-5">
      <header className="glass-card p-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-sm font-bold text-sky-700">
          <BarChart3 size={16} />
          گزارش‌ها
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">گزارش سلامت فروش</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
          نمای مدیریتی از مسیر فروش، نرخ تبدیل و ارزش فرصت‌های بسته‌شده.
        </p>
      </header>

      <SummaryCards metrics={dashboard.metrics} />

      <section className="grid gap-4 md:grid-cols-3">
        <ReportCard icon={Trophy} label="فرصت‌های برنده" value={dashboard.wonLeads.length.toLocaleString('fa-IR')} description={`ارزش بسته‌شده: ${formatPrice(wonValue)}`} />
        <ReportCard icon={TrendingUp} label="نرخ تبدیل" value={`${conversionRate.toLocaleString('fa-IR')}٪`} description="نسبت فرصت‌های برنده به کل فرصت‌ها" />
        <ReportCard icon={BarChart3} label="از دست رفته" value={dashboard.lostLeads.length.toLocaleString('fa-IR')} description="فرصت‌هایی که بسته شده‌اند و نتیجه‌ای ندادند" />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <PipelineOverview items={dashboard.pipelineItems} />
        <SourceBreakdown items={dashboard.sourceItems} />
      </section>
    </div>
  )
}

function ReportCard({ description, icon: Icon, label, value }: { description: string; icon: LucideIcon; label: string; value: string }) {
  return (
    <article className="glass-card p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <strong className="mt-2 block text-2xl font-extrabold text-slate-900">{value}</strong>
        </div>
        <span className="flex size-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
          <Icon size={20} />
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-500">{description}</p>
    </article>
  )
}
