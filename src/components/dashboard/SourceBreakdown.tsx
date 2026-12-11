import type { SourceItem } from '../../types'

export function SourceBreakdown({ items }: { items: SourceItem[] }) {
  return (
    <section className="glass-card p-5">
      <h2 className="text-base font-bold text-slate-900">ورودی مشتری‌ها</h2>
      <p className="mt-1 text-sm leading-7 text-slate-500">فرصت‌ها بیشتر از کدام مسیر می‌آیند</p>

      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item.source}>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="font-bold text-slate-900">{item.label}</span>
              <span className="text-slate-500">{item.count.toLocaleString('fa-IR')} فرصت</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200/70">
              <div className="h-2 rounded-full bg-gradient-to-l from-violet-600 to-fuchsia-400 transition-all duration-700" style={{ width: `${item.percent}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
