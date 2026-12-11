import type { Lead } from '../../types'
import { getPriorityLabel } from '../../utils'
import { StatusBadge } from '../leads/StatusBadge'

type FollowUpQueueProps = {
  leads: Lead[]
}

export function FollowUpQueue({ leads }: FollowUpQueueProps) {
  return (
    <section className="rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
      <h2 className="text-base font-bold text-[#101828]">صف پیگیری</h2>
      <p className="mt-1 text-sm leading-7 text-[#667085]">
        کارهایی که بهتر است امروز از دست نروند.
      </p>

      <div className="mt-4 space-y-3">
        {leads.map((lead) => (
          <article
            key={lead.id}
            className="rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-3 transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-[#101828]">{lead.name}</h3>
                <p className="mt-1 text-sm text-[#667085]">{lead.nextFollowUp}</p>
              </div>
              <StatusBadge status={lead.status} />
            </div>
            <p className="mt-3 text-xs font-medium text-[#667085]">
              اولویت {getPriorityLabel(lead.priority)}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
