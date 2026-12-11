import type { PipelineItem } from '../../types'

export function PipelineOverview({ items }: { items: PipelineItem[] }) {
  return (
    <section className="glass-card p-5">
      <h2 className="text-base font-bold text-slate-900">قیف فروش</h2>
      <p className="mt-1 text-sm leading-7 text-slate-500">
        وضعیت فرصت‌ها از اولین تماس تا نتیجه نهایی
      </p>

      <div className="mt-5 grid gap-3 md:grid-cols-5">
        {items.map((item) => (
          <article className="rounded-2xl border border-slate-200/70 bg-white/70 p-3 transition duration-200 hover:-translate-y-1 hover:shadow-md" key={item.status}>
            <p className="text-xs font-medium text-slate-500">{item.label}</p>
            <strong className="mt-2 block text-2xl font-extrabold text-slate-900">
              {item.count.toLocaleString('fa-IR')}
            </strong>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200/70">
              <div className="h-2 rounded-full bg-gradient-to-l from-indigo-600 to-sky-400 transition-all duration-700" style={{ width: `${item.percent}%` }} />
            </div>
            <p className="mt-2 text-xs text-slate-500">{item.percent.toLocaleString('fa-IR')}٪</p>
          </article>
        ))}
      </div>
    </section>
  )
}
