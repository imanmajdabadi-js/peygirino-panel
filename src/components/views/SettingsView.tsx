import { Bell, Palette, Target } from 'lucide-react'
import { useLeadStore } from '../../store'
import { TextInput } from '../ui/TextInput'
import { Button } from '../ui/Button'

export function SettingsView() {
  const settings = useLeadStore((state) => state.settings)
  const updateSettings = useLeadStore((state) => state.updateSettings)
  const showToast = useLeadStore((state) => state.showToast)

  const teamNameError = settings.teamName.trim() ? '' : 'نام تیم نمی‌تواند خالی باشد.'
  const goalError = settings.dailyGoal >= 1 ? '' : 'هدف روزانه باید حداقل ۱ باشد.'

  function handleSave() {
    if (teamNameError || goalError) {
      showToast({ title: 'تنظیمات معتبر نیست', message: 'مقادیر قرمز را اصلاح کن.', type: 'error' })
      return
    }
    showToast({ title: 'تنظیمات ذخیره شد', message: 'تغییرها روی داشبورد اعمال شد.', type: 'success' })
  }

  return (
    <div className="soft-enter space-y-5">
      <header className="glass-card p-6">
        <h1 className="text-2xl font-extrabold text-slate-900">تنظیمات</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
          تغییرها بلافاصله روی داشبورد اعمال می‌شوند.
        </p>
      </header>

      <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="glass-card p-5">
            <div className="flex items-center gap-2">
              <Palette className="text-violet-600" size={20} />
              <h2 className="font-bold text-slate-900">نمایش و تیم</h2>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <TextInput
                error={teamNameError}
                label="نام تیم"
                name="teamName"
                value={settings.teamName}
                onChange={(event) => updateSettings({ teamName: event.target.value })}
              />
              <TextInput
                error={goalError}
                label="نام مالک فرصت‌های جدید"
                name="ownerName"
                value={settings.ownerName}
                onChange={(event) => updateSettings({ ownerName: event.target.value })}
              />
              <TextInput
                error={goalError}
                label="هدف پیگیری روزانه"
                min={1}
                name="dailyGoal"
                type="number"
                value={settings.dailyGoal}
                onChange={(event) => updateSettings({ dailyGoal: Number(event.target.value) })}
              />
            </div>
          </div>

          <div className="glass-card p-5">
            <div className="flex items-center gap-2">
              <Bell className="text-amber-500" size={20} />
              <h2 className="font-bold text-slate-900">رفتار پنل</h2>
            </div>
            <div className="mt-5 space-y-3">
              <ToggleRow
                checked={settings.showAlerts}
                label="نمایش هشدارهای فروش"
                onChange={(value) => updateSettings({ showAlerts: value })}
              />
              <ToggleRow
                checked={settings.compactCards}
                label="نمایش فشرده کارت‌ها"
                onChange={(value) => updateSettings({ compactCards: value })}
              />
            </div>
          </div>
        </div>

        <aside className="glass-card space-y-4 p-5">
          <div className="flex items-center gap-2">
            <Target className="text-emerald-600" size={20} />
            <h2 className="font-bold text-slate-900">خلاصه تنظیمات</h2>
          </div>
          <dl className="space-y-3 text-sm text-slate-600">
            <div className="flex justify-between"><dt>تیم</dt><dd className="font-semibold text-slate-900">{settings.teamName || 'بدون نام'}</dd></div>
            <div className="flex justify-between"><dt>مالک</dt><dd className="font-semibold text-slate-900">{settings.ownerName || 'بدون نام'}</dd></div>
            <div className="flex justify-between"><dt>هدف روزانه</dt><dd className="font-semibold text-slate-900">{settings.dailyGoal.toLocaleString('fa-IR')} پیگیری</dd></div>
          </dl>
          <Button className="w-full" onClick={handleSave}>ذخیره تنظیمات</Button>
        </aside>
      </section>
    </div>
  )
}

function ToggleRow({ checked, label, onChange }: { checked: boolean; label: string; onChange: (value: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/70 p-3 text-sm text-slate-700">
      <span>{label}</span>
      <input checked={checked} className="size-4 accent-indigo-600" type="checkbox" onChange={(event) => onChange(event.target.checked)} />
    </label>
  )
}
