import { ClipboardList, Plus } from 'lucide-react'
import { Button } from '../ui/Button'

type DashboardHeaderProps = {
  onAddLeadClick: () => void
  onFollowUpsClick: () => void
}

export function DashboardHeader({ onAddLeadClick, onFollowUpsClick }: DashboardHeaderProps) {
  return (
    <header className="glass-card p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-700">نمای امروز فروش</span>
          <h1 className="mt-4 max-w-3xl text-2xl font-extrabold leading-[1.75] text-slate-900 md:text-[32px]">
            پیگیری مشتری‌ها بدون گم شدن بین تماس، پیام و یادداشت
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
            فرصت‌ها، پیگیری‌های امروز و مشتری‌های مهم را در یک صفحه ببین و تصمیم بگیر کدام را اول انجام بدهی.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={onAddLeadClick}><Plus size={17} />ثبت فرصت جدید</Button>
          <Button variant="secondary" onClick={onFollowUpsClick}><ClipboardList size={17} />مرور پیگیری‌ها</Button>
        </div>
      </div>
    </header>
  )
}
