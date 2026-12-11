import type { Lead } from '../../types'
import { getPriorityLabel, getStatusLabel } from '../../utils'

export function PriorityLeads({ leads }: { leads: Lead[] }) {
  return (
    <section className="glass-card p-5">
      <h2 className="text-base font-bold text-slate-900">اولویت امروز</h2>
      <p className="mt-1 text-sm leading-7 text-slate-500">
        مهم‌ترین فرصت‌های باز، بر اساس اولویت و مرحله فروش
      </p>
      <ul className="mt-4 space-y-3">
        {leads.map((lead) => (
          <li className="rounded-2xl border border-slate-200/70 bg-white/70 p-3 transition duration-200 hover:-translate-y-0.5 hover:shadow-md" key={lead.id}>
            <h3 className="font-bold text-slate-900">{lead.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{lead.company}</p>
            <p className="mt-2 text-xs font-medium text-slate-500">
              {getStatusLabel(lead.status)} · اولویت {getPriorityLabel(lead.priority)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
