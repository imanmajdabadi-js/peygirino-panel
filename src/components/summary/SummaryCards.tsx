import { CircleDollarSign, Flame, ListChecks, UsersRound } from 'lucide-react'
import type { DashboardMetrics } from '../../types'
import { formatPrice } from '../../utils'
import { StatCard } from './StatCard'

type SummaryCardsProps = {
  metrics: DashboardMetrics
}

export function SummaryCards({ metrics }: SummaryCardsProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        hint="همه فرصت‌هایی که تا امروز ثبت شده‌اند"
        icon={UsersRound}
        label="کل فرصت‌ها"
        tone="slate"
        value={metrics.totalLeads.toLocaleString('fa-IR')}
      />
      <StatCard
        hint="فرصت‌هایی که هنوز به نتیجه نهایی نرسیده‌اند"
        icon={ListChecks}
        label="فرصت‌های باز"
        tone="indigo"
        value={metrics.openLeads.toLocaleString('fa-IR')}
      />
      <StatCard
        hint={`${metrics.overdueCount.toLocaleString('fa-IR')} پیگیری عقب‌افتاده نیاز به اقدام فوری دارد`}
        icon={Flame}
        label="پیگیری امروز"
        tone="amber"
        value={metrics.todayCount.toLocaleString('fa-IR')}
      />
      <StatCard
        hint="جمع ارزش فرصت‌های در جریان"
        icon={CircleDollarSign}
        label="ارزش فرصت‌های باز"
        tone="emerald"
        value={formatPrice(metrics.totalValue)}
      />
    </section>
  )
}
