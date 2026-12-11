import type { LeadSourceFilter, LeadStatusFilter } from '../../types'
import { Button } from '../ui/Button'
import { SelectInput } from '../ui/SelectInput'
import { TextInput } from '../ui/TextInput'

type LeadFiltersProps = {
  hasActiveFilters: boolean
  resultCount: number
  search: string
  statusFilter: LeadStatusFilter
  sourceFilter: LeadSourceFilter
  totalCount: number
  onSearchChange: (value: string) => void
  onStatusChange: (value: LeadStatusFilter) => void
  onSourceChange: (value: LeadSourceFilter) => void
  onReset: () => void
}

const statusOptions = [
  { label: 'همه وضعیت‌ها', value: 'all' },
  { label: 'جدید', value: 'new' },
  { label: 'تماس گرفته شده', value: 'contacted' },
  { label: 'پروپوزال', value: 'proposal' },
  { label: 'برنده شده', value: 'won' },
  { label: 'از دست رفته', value: 'lost' },
]

const sourceOptions = [
  { label: 'همه ورودی‌ها', value: 'all' },
  { label: 'اینستاگرام', value: 'instagram' },
  { label: 'وب‌سایت', value: 'website' },
  { label: 'معرفی', value: 'referral' },
  { label: 'تماس تلفنی', value: 'phone' },
]

export function LeadFilters({
  hasActiveFilters,
  resultCount,
  search,
  statusFilter,
  sourceFilter,
  totalCount,
  onReset,
  onSearchChange,
  onSourceChange,
  onStatusChange,
}: LeadFiltersProps) {
  return (
    <section className="rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-base font-bold text-[#101828]">
            مدیریت فرصت‌ها
          </h2>
          <p className="mt-1 text-sm text-[#667085]">
            {resultCount} فرصت از {totalCount} فرصت نمایش داده می‌شود
          </p>
        </div>

        {hasActiveFilters ? (
          <span className="w-fit rounded-full bg-[#ecfdf3] px-3 py-1 text-xs font-bold text-[#027a48]">
            فیلتر فعال است
          </span>
        ) : null}
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_180px_180px_auto]">
        <TextInput
          label="جست‌وجو"
          name="search"
          placeholder="نام مشتری، شرکت یا خدمت"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        <SelectInput
          label="وضعیت"
          name="status"
          options={statusOptions}
          value={statusFilter}
          onChange={(event) =>
            onStatusChange(event.target.value as LeadStatusFilter)
          }
        />

        <SelectInput
          label="ورودی"
          name="source"
          options={sourceOptions}
          value={sourceFilter}
          onChange={(event) =>
            onSourceChange(event.target.value as LeadSourceFilter)
          }
        />

        <div className="flex items-end">
          <Button
            className="w-full"
            disabled={!hasActiveFilters}
            variant="secondary"
            onClick={onReset}
          >
            پاک کردن
          </Button>
        </div>
      </div>
    </section>
  )
}
