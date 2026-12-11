import type { LeadStatus } from '../../types'
import { cn, getStatusLabel } from '../../utils'

type StatusBadgeProps = {
  status: LeadStatus
}

const statusStyles: Record<LeadStatus, string> = {
  new: 'bg-[#eff6ff] text-[#1d4ed8]',
  contacted: 'bg-[#ecfdf3] text-[#027a48]',
  proposal: 'bg-[#fff7ed] text-[#c2410c]',
  won: 'bg-[#f0fdf4] text-[#15803d]',
  lost: 'bg-[#fff1f2] text-[#be123c]',
}

export function StatusBadge({ status }: StatusBadgeProps) {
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
