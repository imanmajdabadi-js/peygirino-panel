import type { PipelineItem } from '../../types'

type PipelineOverviewProps = {
  items: PipelineItem[]
}

export function PipelineOverview({ items }: PipelineOverviewProps) {
  return (
    <section className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-bold text-[#101828]">قیف فروش</h2>
        <p className="text-sm leading-7 text-[#667085]">
          وضعیت فرصت‌ها از تماس اول تا نتیجه نهایی.
        </p>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-5">
        {items.map((item) => (
          <article
            key={item.status}
            className="rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-3 transition duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-sm"
          >
            <p className="text-xs font-medium text-[#667085]">{item.label}</p>
            <strong className="mt-2 block text-2xl font-extrabold text-[#101828]">
              {item.count}
            </strong>
            <div className="mt-4 h-2 rounded-full bg-white">
              <div
                className="h-2 rounded-full bg-[#2563eb]"
                style={{ width: `${item.percent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#667085]">{item.percent}٪</p>
          </article>
        ))}
      </div>
    </section>
  )
}
