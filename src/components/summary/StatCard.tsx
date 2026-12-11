import type { LucideIcon } from 'lucide-react'
import { cn } from '../../utils'

type StatTone = 'emerald' | 'indigo' | 'amber' | 'slate'

type StatCardProps = {
  hint: string
  icon: LucideIcon
  label: string
  tone: StatTone
  value: string
}

const toneStyles: Record<StatTone, string> = {
  emerald: 'from-emerald-500 to-teal-400 shadow-emerald-500/30',
  indigo: 'from-indigo-500 to-sky-400 shadow-indigo-500/30',
  amber: 'from-amber-400 to-orange-400 shadow-amber-500/30',
  slate: 'from-slate-700 to-slate-500 shadow-slate-700/30',
}

export function StatCard({ hint, icon: Icon, label, tone, value }: StatCardProps) {
  return (
    <article className="glass-card group p-5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <strong className="mt-2 block text-2xl font-extrabold text-slate-900">
            {value}
          </strong>
        </div>
        <span
          className={cn(
            'flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg',
            toneStyles[tone],
          )}
        >
          <Icon size={21} />
        </span>
      </div>
      <p className="mt-4 border-t border-slate-200/70 pt-3 text-xs leading-6 text-slate-500">
        {hint}
      </p>
    </article>
  )
}
