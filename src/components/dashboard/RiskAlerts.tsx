import { AlertTriangle } from 'lucide-react'
import type { Lead } from '../../types'
import { formatPrice, getSourceLabel } from '../../utils'

type RiskAlertsProps = {
  leads: Lead[]
}

export function RiskAlerts({ leads }: RiskAlertsProps) {
  return (
    <section className="rounded-3xl border border-amber-200 bg-amber-50/80 p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <AlertTriangle size={20} />
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900">هشدارهای فروش</h2>
            <p className="mt-1 text-sm text-amber-800">فرصت‌های پرریسک یا با پیگیری نزدیک</p>
          </div>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-bold text-amber-700">
          {leads.length.toLocaleString('fa-IR')}
        </span>
      </div>

      <ul className="mt-4 space-y-3">
        {leads.length === 0 ? (
          <li className="rounded-xl bg-white p-4 text-sm text-amber-800">فعلاً هشداری وجود ندارد.</li>
        ) : (
          leads.map((lead) => (
            <li className="rounded-xl bg-white p-4 shadow-sm" key={lead.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900">{lead.name}</h3>
                  <p className="mt-1 text-sm text-amber-800">
                    {lead.company} · {getSourceLabel(lead.source)}
                  </p>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">فوری</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
                <span>ارزش: {formatPrice(lead.value)}</span>
              </div>
            </li>
          ))
        )}
      </ul>
    </section>
  )
}
