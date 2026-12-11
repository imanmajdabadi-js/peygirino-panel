import type { Lead } from '../../types'
import { formatFollowUp, getFollowUpLabel, getFollowUpState, getPriorityLabel } from '../../utils'
import { StatusBadge } from '../leads/StatusBadge'

type FollowUpQueueProps = {
  leads: Lead[]
  now: Date
}

export function FollowUpQueue({ leads, now }: FollowUpQueueProps) {
  return (
    <section className="glass-card p-5">
      <h2 className="text-base font-bold text-slate-900">صف پیگیری</h2>
      <p className="mt-1 text-sm leading-7 text-slate-500">
        نزدیک‌ترین پیگیری‌ها به ترتیب زمان
      </p>

      {leads.length === 0 ? (
        <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
          پیگیری زمان‌داری ثبت نشده است.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {leads.map((lead) => {
            const state = getFollowUpState(lead.followUpAt, now)

            return (
              <li className="rounded-2xl border border-slate-200/70 bg-white/70 p-3 transition duration-200 hover:-translate-y-0.5 hover:shadow-md" key={lead.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900">{lead.name}</h3>
                    <p className="mt-1 text-sm text-slate-500">{formatFollowUp(lead.followUpAt)}</p>
                  </div>
                  <StatusBadge status={lead.status} />
                </div>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  {getFollowUpLabel(state)} · اولویت {getPriorityLabel(lead.priority)}
                </p>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
