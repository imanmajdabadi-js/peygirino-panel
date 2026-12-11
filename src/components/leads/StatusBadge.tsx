import type { LeadStatus } from '../../types'
import { cn, getStatusLabel } from '../../utils'

const statusStyles: Record<LeadStatus, string> = {
  new: 'bg-indigo-100 text-indigo-700',
  contacted: 'bg-sky-100 text-sky-700',
  proposal: 'bg-amber-100 text-amber-800',
  won: 'bg-emerald-100 text-emerald-700',
  lost: 'bg-rose-100 text-rose-700',
}

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-3 py-1 text-xs font-bold',
        statusStyles[status],
      )}
    >
      {getStatusLabel(status)}
    </span>
  )
}
