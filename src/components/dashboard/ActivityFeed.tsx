import { CheckCircle2, Clock3, PlusCircle } from 'lucide-react'
import type { ActivityTone, SalesActivity } from '../../types'
import { cn, formatRelativeTime } from '../../utils'

const toneStyles: Record<ActivityTone, string> = {
  green: 'bg-emerald-100 text-emerald-700',
  orange: 'bg-amber-100 text-amber-700',
  blue: 'bg-indigo-100 text-indigo-700',
}

const toneIcons: Record<ActivityTone, typeof CheckCircle2> = {
  green: CheckCircle2,
  orange: Clock3,
  blue: PlusCircle,
}

type ActivityFeedProps = {
  activities: SalesActivity[]
  now: Date
}

export function ActivityFeed({ activities, now }: ActivityFeedProps) {
  return (
    <section className="glass-card p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">آخرین فعالیت‌ها</h2>
          <p className="mt-1 text-sm text-slate-500">تغییرهای مهم مسیر فروش</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-600">
          {activities.length.toLocaleString('fa-IR')}
        </span>
      </div>

      <ol className="mt-4 space-y-4">
        {activities.map((activity) => {
          const Icon = toneIcons[activity.tone]

          return (
            <li className="flex gap-3" key={activity.id}>
              <span className={cn('mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl', toneStyles[activity.tone])}>
                <Icon size={18} />
              </span>
              <div className="min-w-0 flex-1 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">{activity.title}</h3>
                  <time className="shrink-0 text-xs text-slate-400">
                    {formatRelativeTime(activity.occurredAt, now)}
                  </time>
                </div>
                <p className="mt-1 text-sm leading-6 text-slate-600">{activity.description}</p>
                <p className="mt-1 text-xs font-bold text-slate-500">{activity.leadName}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
