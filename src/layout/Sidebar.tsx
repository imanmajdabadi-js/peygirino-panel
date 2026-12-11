import {
  BarChart3,
  CalendarCheck,
  LayoutDashboard,
  Settings,
  Sparkles,
  UsersRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useLeadStore } from '../store'
import type { DashboardView } from '../types'
import { cn, isUrgentLead } from '../utils'

type MenuItem = {
  label: string
  icon: LucideIcon
  view: DashboardView
}

const menuItems: MenuItem[] = [
  { label: 'داشبورد', icon: LayoutDashboard, view: 'dashboard' },
  { label: 'فرصت‌ها', icon: UsersRound, view: 'customers' },
  { label: 'پیگیری‌ها', icon: CalendarCheck, view: 'followups' },
  { label: 'گزارش‌ها', icon: BarChart3, view: 'reports' },
  { label: 'تنظیمات', icon: Settings, view: 'settings' },
]

export function Sidebar() {
  const activeView = useLeadStore((state) => state.activeView)
  const setActiveView = useLeadStore((state) => state.setActiveView)
  const leads = useLeadStore((state) => state.leads)
  const urgentCount = leads.filter((lead) => isUrgentLead(lead, new Date())).length

  return (
    <>
      <aside className="fixed right-0 top-0 hidden h-screen w-72 flex-col border-l border-white/10 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 p-5 text-white shadow-2xl lg:flex">
        <Brand />

        <nav aria-label="منوی اصلی" className="mt-8 space-y-1.5">
          {menuItems.map((item) => (
            <SidebarLink
              active={activeView === item.view}
              icon={item.icon}
              key={item.view}
              label={item.label}
              onClick={() => setActiveView(item.view)}
            />
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-amber-400/90 text-slate-900">
              <Sparkles size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold">نیاز به توجه</p>
              <p className="mt-1 text-xs text-white/60">
                {urgentCount} پیگیری امروز یا عقب‌افتاده
              </p>
            </div>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-white/60 bg-white/80 px-4 py-3 backdrop-blur-xl lg:hidden">
        <Brand compact />
        <nav aria-label="منوی موبایل" className="mt-3 grid grid-cols-4 gap-2">
          {menuItems
            .filter((item) => item.view !== 'settings')
            .map((item) => {
              const Icon = item.icon
              const isActive = activeView === item.view

              return (
                <button
                  aria-label={item.label}
                  className={cn(
                    'flex h-10 items-center justify-center rounded-xl border transition',
                    isActive
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 bg-white text-slate-500',
                  )}
                  key={item.view}
                  type="button"
                  onClick={() => setActiveView(item.view)}
                >
                  <Icon size={18} />
                </button>
              )
            })}
        </nav>
      </header>
    </>
  )
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-400 text-lg font-extrabold text-white shadow-lg shadow-indigo-500/30">
        پ
      </span>
      <div>
        <p className={cn('font-extrabold', compact ? 'text-slate-900' : 'text-white')}>
          پیگیرینو
        </p>
        <p className={cn('text-xs', compact ? 'text-slate-500' : 'text-white/55')}>
          پنل پیگیری مشتری
        </p>
      </div>
    </div>
  )
}

type SidebarLinkProps = {
  label: string
  icon: LucideIcon
  active: boolean
  onClick: () => void
}

function SidebarLink({ label, icon: Icon, active, onClick }: SidebarLinkProps) {
  return (
    <button
      aria-current={active ? 'page' : undefined}
      className={cn(
        'flex h-12 w-full items-center gap-3 rounded-xl px-4 text-sm font-medium transition duration-200',
        active
          ? 'bg-white text-slate-900 shadow-lg shadow-black/20'
          : 'text-white/70 hover:bg-white/10 hover:text-white',
      )}
      type="button"
      onClick={onClick}
    >
      <Icon size={19} />
      {label}
    </button>
  )
}
