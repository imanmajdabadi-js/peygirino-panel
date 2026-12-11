import { useState } from 'react'
import { Bell, Palette, Save, Settings } from 'lucide-react'
import { useLeadStore } from '../../store'
import { Button } from '../ui/Button'
import { TextInput } from '../ui/TextInput'

export function SettingsView() {
  const showToast = useLeadStore((state) => state.showToast)
  const [compactCards, setCompactCards] = useState(false)
  const [dailyGoal, setDailyGoal] = useState(6)
  const [saved, setSaved] = useState(false)
  const [showAlerts, setShowAlerts] = useState(true)
  const [teamName, setTeamName] = useState('تیم فروش ایمان')

  const teamNameError = !teamName.trim() ? 'نام تیم نمی‌تواند خالی باشد.' : ''
  const dailyGoalError =
    dailyGoal < 1 ? 'هدف روزانه باید حداقل ۱ پیگیری باشد.' : ''

  function handleSave() {
    if (teamNameError || dailyGoalError) {
      showToast({
        message: 'لطفاً تنظیمات را کامل و معتبر وارد کن.',
        title: 'تنظیمات معتبر نیست',
        type: 'error',
      })
      return
    }

    setSaved(true)
    showToast({
      message: 'تنظیمات نمایشی پنل به‌روزرسانی شد.',
      title: 'تنظیمات ذخیره شد',
      type: 'success',
    })
  }

  return (
    <div className="soft-enter space-y-5">
      <header className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)]">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#eff6ff] px-3 py-1 text-sm font-medium text-[#1d4ed8]">
          <Settings size={16} />
          تنظیمات
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-[#101828]">
          تنظیمات فضای کاری
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[#667085]">
          این تنظیمات داخل همین نمونه تغییر می‌کنند تا پنل حالت تعاملی واقعی
          داشته باشد.
        </p>
      </header>

      <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
            <div className="flex items-center gap-2">
              <Palette className="text-[#7c3aed]" size={20} />
              <h2 className="font-bold text-[#101828]">نمایش پنل</h2>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <TextInput
                error={teamNameError}
                label="نام تیم"
                name="teamName"
                value={teamName}
                onChange={(event) => {
                  setTeamName(event.target.value)
                  setSaved(false)
                }}
              />

              <TextInput
                error={dailyGoalError}
                label="هدف پیگیری روزانه"
                min={1}
                name="dailyGoal"
                type="number"
                value={dailyGoal}
                onChange={(event) => {
                  setDailyGoal(Number(event.target.value))
                  setSaved(false)
                }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
            <div className="flex items-center gap-2">
              <Bell className="text-[#f59e0b]" size={20} />
              <h2 className="font-bold text-[#101828]">رفتارهای پنل</h2>
            </div>

            <div className="mt-5 space-y-3">
              <SettingToggle
                checked={showAlerts}
                label="نمایش هشدارهای فروش"
                onChange={() => {
                  setShowAlerts(!showAlerts)
                  setSaved(false)
                }}
              />
              <SettingToggle
                checked={compactCards}
                label="نمایش فشرده کارت‌ها"
                onChange={() => {
                  setCompactCards(!compactCards)
                  setSaved(false)
                }}
              />
            </div>
          </div>
        </div>

        <aside className="rounded-2xl border border-[#e5e7eb] bg-white p-5 shadow-[0_14px_45px_rgba(15,23,42,0.07)]">
          <h2 className="font-bold text-[#101828]">پیش‌نمایش تنظیمات</h2>
          <div className="mt-4 space-y-3 text-sm text-[#475467]">
            <p>نام تیم: {teamName || 'بدون نام'}</p>
            <p>هدف روزانه: {dailyGoal} پیگیری</p>
            <p>هشدارها: {showAlerts ? 'فعال' : 'غیرفعال'}</p>
            <p>کارت فشرده: {compactCards ? 'فعال' : 'غیرفعال'}</p>
          </div>

          <Button className="mt-5 w-full" onClick={handleSave}>
            <Save size={17} />
            ذخیره تنظیمات
          </Button>

          {saved ? (
            <p className="mt-3 rounded-xl bg-[#ecfdf3] p-3 text-sm text-[#027a48]">
              تنظیمات این نمونه ذخیره شد.
            </p>
          ) : null}
        </aside>
      </section>
    </div>
  )
}

type SettingToggleProps = {
  checked: boolean
  label: string
  onChange: () => void
}

function SettingToggle({ checked, label, onChange }: SettingToggleProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-3 text-sm text-[#475467] transition hover:-translate-y-0.5 hover:bg-white hover:shadow-sm">
      <span>{label}</span>
      <input
        checked={checked}
        className="size-4 accent-[#2563eb]"
        type="checkbox"
        onChange={onChange}
      />
    </label>
  )
}
