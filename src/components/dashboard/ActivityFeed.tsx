import { CheckCircle2, Clock3, PlusCircle } from 'lucide-react'
import type { SalesActivity, SalesActivityTone } from '../../types'

type ActivityFeedProps = {
  activities: SalesActivity[]
}

function getActivityIcon(tone: SalesActivityTone) {
  if (tone === 'green') {
    return <CheckCircle2 size={18} />
  }

  if (tone === 'orange') {
    return <Clock3 size={18} />
  }

  return <PlusCircle size={18} />
}

function getActivityColor(tone: SalesActivityTone) {
  if (tone === 'green') {
    return 'bg-[#ecfdf3] text-[#027a48]'
  }

  if (tone === 'orange') {
    return 'bg-[#fff7ed] text-[#c2410c]'
  }

  return 'bg-[#eff6ff] text-[#1d4ed8]'
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <section className="rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#101828]">آخرین فعالیت‌ها</h2>
          <p className="mt-1 text-sm text-[#667085]">
            تغییرهای مهم مسیر فروش در یک نگاه
          </p>
        </div>
        <span className="rounded-full bg-[#f2f4f7] px-3 py-1 text-sm font-bold text-[#475467]">
          {activities.length}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {activities.map((activity) => (
          <article className="flex gap-3" key={activity.id}>
            <span
              className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${getActivityColor(
                activity.tone,
              )}`}
            >
              {getActivityIcon(activity.tone)}
            </span>

            <div className="min-w-0 flex-1 border-b border-[#f2f4f7] pb-3 last:border-b-0 last:pb-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-[#101828]">
                  {activity.title}
                </h3>
                <span className="shrink-0 text-xs text-[#98a2b3]">
                  {activity.time}
                </span>
              </div>
              <p className="mt-1 text-sm leading-6 text-[#667085]">
                {activity.description}
              </p>
              <p className="mt-1 text-xs font-bold text-[#475467]">
                {activity.leadName}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
