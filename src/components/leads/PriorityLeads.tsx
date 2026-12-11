import type { Lead } from '../../types'
import { getPriorityLabel, getStatusLabel } from '../../utils'

type PriorityLeadsProps = {
  leads: Lead[]
}

export function PriorityLeads({ leads }: PriorityLeadsProps) {
  return (
    <section className="rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
      <h2 className="text-base font-bold text-[#101828]">اولویت امروز</h2>
      <p className="mt-1 text-sm leading-7 text-[#667085]">
        این سه فرصت بهتر است زودتر پیگیری شوند.
      </p>

      <div className="mt-4 space-y-3">
        {leads.map((lead) => (
          <article
            key={lead.id}
            className="rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-3 transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
          >
            <h3 className="font-bold text-[#101828]">{lead.name}</h3>
            <p className="mt-1 text-sm text-[#667085]">{lead.company}</p>
            <p className="mt-2 text-xs font-medium text-[#667085]">
              {getStatusLabel(lead.status)} - اولویت{' '}
              {getPriorityLabel(lead.priority)}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
