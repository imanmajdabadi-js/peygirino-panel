import { CalendarClock, Wallet } from 'lucide-react'
import type { Lead, LeadStatus } from '../../types'
import {
  formatFollowUp,
  formatPrice,
  getFollowUpLabel,
  getFollowUpState,
  getPriorityLabel,
  getSourceLabel,
  isOpenLead,
  cn,
} from '../../utils'
import { StatusBadge } from './StatusBadge'

type LeadCardProps = {
  lead: Lead
  now: Date
  compact?: boolean
  onStatusChange: (leadId: number, status: LeadStatus) => void
}

const actionClass =
  'rounded-xl border px-3 py-2 text-sm font-semibold transition duration-200 hover:-translate-y-0.5'

export function LeadCard({ lead, now, compact = false, onStatusChange }: LeadCardProps) {
  const followUpState = getFollowUpState(lead.followUpAt, now)
  const isOpen = isOpenLead(lead)

  return (
    <article className="glass-card group p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/10">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={lead.status} />
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
              اولویت {getPriorityLabel(lead.priority)}
            </span>
            {isOpen && followUpState !== 'upcoming' ? (
              <span
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-bold',
                  followUpState === 'overdue'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-amber-100 text-amber-700',
                )}
              >
                {getFollowUpLabel(followUpState)}
              </span>
            ) : null}
          </div>

          <h2 className="mt-3 text-lg font-extrabold text-slate-900">
            {lead.name}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {lead.company} · {lead.service}
          </p>
          {compact ? null : (
            <p className="mt-3 text-sm leading-7 text-slate-600">{lead.lastNote}</p>
          )}
        </div>

        <dl className="grid min-w-56 gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-slate-500">مسیر ورود</dt>
            <dd className="font-semibold text-slate-800">{getSourceLabel(lead.source)}</dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="flex items-center gap-1 text-slate-500">
              <CalendarClock size={14} />
              پیگیری
            </dt>
            <dd className="text-left font-semibold text-slate-800">
              {formatFollowUp(lead.followUpAt)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-slate-200 pt-3">
            <dt className="flex items-center gap-1 text-slate-500">
              <Wallet size={14} />
              ارزش
            </dt>
            <dd className="font-extrabold text-slate-900">{formatPrice(lead.value)}</dd>
          </div>
        </dl>
      </div>

      {isOpen ? (
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            className={cn(actionClass, 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50')}
            type="button"
            onClick={() => onStatusChange(lead.id, 'contacted')}
          >
            تماس انجام شد
          </button>
          <button
            className={cn(actionClass, 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50')}
            type="button"
            onClick={() => onStatusChange(lead.id, 'proposal')}
          >
            پروپوزال ارسال شد
          </button>
          <button
            className={cn(actionClass, 'border-emerald-500 bg-emerald-50 text-emerald-700 hover:bg-emerald-100')}
            type="button"
            onClick={() => onStatusChange(lead.id, 'won')}
          >
            نهایی شد
          </button>
          <button
            className={cn(actionClass, 'border-rose-400 bg-rose-50 text-rose-700 hover:bg-rose-100')}
            type="button"
            onClick={() => onStatusChange(lead.id, 'lost')}
          >
            از دست رفت
          </button>
        </div>
      ) : null}
    </article>
  )
}
