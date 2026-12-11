import { AlertTriangle } from 'lucide-react'
import type { Lead } from '../../types'
import { formatPrice, getSourceLabel } from '../../utils'

type RiskAlertsProps = {
  leads: Lead[]
}

export function RiskAlerts({ leads }: RiskAlertsProps) {
  return (
    <section className="rounded-2xl border border-[#fed7aa] bg-[#fffbeb] p-5 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#fff7ed] text-[#c2410c]">
            <AlertTriangle size={20} />
          </span>
          <div>
            <h2 className="text-base font-bold text-[#101828]">
              هشدارهای فروش
            </h2>
            <p className="mt-1 text-sm text-[#92400e]">
              فرصت‌هایی که بهتر است زودتر پیگیری شوند
            </p>
          </div>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-[#c2410c]">
          {leads.length}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {leads.length === 0 ? (
          <p className="rounded-xl bg-white p-4 text-sm text-[#92400e]">
            فعلاً فرصت پرریسکی در لیست نیست.
          </p>
        ) : (
          leads.map((lead) => (
            <article
              className="rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-0.5"
              key={lead.id}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-[#101828]">{lead.name}</h3>
                  <p className="mt-1 text-sm text-[#92400e]">
                    {lead.company} - {getSourceLabel(lead.source)}
                  </p>
                </div>
                <span className="rounded-full bg-[#fff7ed] px-3 py-1 text-xs font-bold text-[#c2410c]">
                  فوری
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#475467]">
                <span>پیگیری بعدی: {lead.nextFollowUp}</span>
                <span className="font-bold text-[#101828]">
                  {formatPrice(lead.value)}
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  )
}
