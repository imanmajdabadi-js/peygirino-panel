import { SearchX } from 'lucide-react'
import type { Lead, LeadStatus } from '../../types'
import { Button } from '../ui/Button'
import { LeadCard } from './LeadCard'

type LeadListProps = {
  hasActiveFilters: boolean
  leads: Lead[]
  now: Date
  onStatusChange: (leadId: number, status: LeadStatus) => void
  onResetFilters: () => void
}

export function LeadList({
  hasActiveFilters,
  leads,
  now,
  onResetFilters,
  onStatusChange,
}: LeadListProps) {
  if (leads.length === 0) {
    return (
      <div className="glass-card border-dashed p-10 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
          <SearchX size={24} />
        </span>
        <h3 className="mt-4 text-lg font-bold text-slate-900">
          {hasActiveFilters ? 'نتیجه‌ای پیدا نشد' : 'هنوز فرصتی ثبت نشده است'}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-slate-500">
          {hasActiveFilters
            ? 'جست‌وجو یا فیلترهای انتخابی با هیچ فرصتی مطابقت ندارد.'
            : 'اولین فرصت را از فرم کناری ثبت کن تا اینجا نمایش داده شود.'}
        </p>
        {hasActiveFilters ? (
          <Button className="mt-5" variant="secondary" onClick={onResetFilters}>
            نمایش همه فرصت‌ها
          </Button>
        ) : null}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {leads.map((lead) => (
        <LeadCard
          key={lead.id}
          lead={lead}
          now={now}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  )
}
