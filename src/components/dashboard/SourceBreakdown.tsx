import type { SourceItem } from '../../types'

type SourceBreakdownProps = {
  items: SourceItem[]
}

export function SourceBreakdown({ items }: SourceBreakdownProps) {
  return (
    <section className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
      <div>
        <h2 className="text-base font-bold text-[#101828]">ورودی مشتری‌ها</h2>
        <p className="mt-1 text-sm leading-7 text-[#667085]">
          نشان می‌دهد فرصت‌ها بیشتر از کدام مسیر می‌آیند.
        </p>
      </div>

      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div key={item.source}>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="font-bold text-[#101828]">{item.label}</span>
              <span className="text-[#667085]">{item.count} فرصت</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-[#edf0f4]">
              <div
                className="h-2 rounded-full bg-[#7c3aed]"
                style={{ width: `${item.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
