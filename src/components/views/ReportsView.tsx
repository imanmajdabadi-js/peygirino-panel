import { BarChart3, TrendingUp, Trophy } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { LeadDashboardData } from '../../hooks'
import { formatPrice } from '../../utils'
import { PipelineOverview } from '../dashboard/PipelineOverview'
import { SourceBreakdown } from '../dashboard/SourceBreakdown'
import { SummaryCards } from '../summary/SummaryCards'

type ReportsViewProps = {
  dashboard: LeadDashboardData
}

export function ReportsView({ dashboard }: ReportsViewProps) {
  const conversionRate =
    dashboard.metrics.totalLeads === 0
      ? 0
      : Math.round(
          (dashboard.wonLeads.length / dashboard.metrics.totalLeads) * 100,
        )
  const wonValue = dashboard.wonLeads.reduce(
    (sum, lead) => sum + lead.value,
    0,
  )

  return (
    <div className="soft-enter space-y-5">
      <header className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)]">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#eff6ff] px-3 py-1 text-sm font-bold text-[#1d4ed8]">
          <BarChart3 size={16} />
          گزارش‌ها
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-[#101828]">
          گزارش سلامت فروش
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#667085]">
          این صفحه برای نگاه مدیریتی ساخته شده؛ سریع نشان می‌دهد فرصت‌ها کجا
          هستند و چقدر از مسیر فروش به نتیجه رسیده است.
        </p>
      </header>

      <SummaryCards metrics={dashboard.metrics} />

      <section className="grid gap-4 md:grid-cols-3">
        <ReportCard
          icon={Trophy}
          label="فرصت‌های برنده"
          value={dashboard.wonLeads.length.toString()}
          description={`ارزش بسته‌شده: ${formatPrice(wonValue)}`}
        />
        <ReportCard
          icon={TrendingUp}
          label="نرخ تبدیل"
          value={`${conversionRate}٪`}
          description="نسبت فرصت‌های برنده به کل فرصت‌ها"
        />
        <ReportCard
          icon={BarChart3}
          label="فرصت‌های از دست رفته"
          value={dashboard.lostLeads.length.toString()}
          description="برای تحلیل دلیل شکست در نسخه‌های بعدی"
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <PipelineOverview items={dashboard.pipelineItems} />
        <SourceBreakdown items={dashboard.sourceItems} />
      </section>
    </div>
  )
}

type ReportCardProps = {
  description: string
  icon: LucideIcon
  label: string
  value: string
}

function ReportCard({
  description,
  icon: Icon,
  label,
  value,
}: ReportCardProps) {
  return (
    <article className="rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-[0_14px_45px_rgba(15,23,42,0.07)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(15,23,42,0.1)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#667085]">{label}</p>
          <strong className="mt-2 block text-2xl font-extrabold text-[#101828]">
            {value}
          </strong>
        </div>
        <span className="flex size-11 items-center justify-center rounded-2xl bg-[#eff6ff] text-[#1d4ed8]">
          <Icon size={20} />
        </span>
      </div>
      <p className="mt-4 text-sm leading-7 text-[#667085]">{description}</p>
    </article>
  )
}
