import type { Lead, SalesActivity, Settings } from '../types'
import { toDateTimeLocal } from '../utils'

/** زمانی را برمی‌گرداند که `dayOffset` روز با امروز فاصله دارد و ساعت آن مشخص است. */
function atDay(dayOffset: number, hour: number, minute = 0) {
  const date = new Date()
  date.setDate(date.getDate() + dayOffset)
  date.setHours(hour, minute, 0, 0)

  return toDateTimeLocal(date)
}

export const leads: Lead[] = [
  {
    id: 1,
    name: 'مهسا رحیمی',
    company: 'کلینیک آرامیس',
    service: 'طراحی سایت رزرو نوبت',
    source: 'instagram',
    status: 'contacted',
    priority: 'high',
    value: 68000000,
    followUpAt: atDay(0, 16),
    lastNote: 'نمونه کار دیده و درباره زمان تحویل سوال دارد.',
    owner: 'ایمان',
  },
  {
    id: 2,
    name: 'حامد شریفی',
    company: 'آموزشگاه مسیر نو',
    service: 'پنل ثبت نام دوره',
    source: 'website',
    status: 'proposal',
    priority: 'high',
    value: 92000000,
    followUpAt: atDay(1, 9),
    lastNote: 'پروپوزال ارسال شده و نیاز به پیگیری قیمت دارد.',
    owner: 'ایمان',
  },
  {
    id: 3,
    name: 'سارا کاظمی',
    company: 'استودیو مانا',
    service: 'لندینگ پیج کمپین',
    source: 'referral',
    status: 'new',
    priority: 'medium',
    value: 34000000,
    followUpAt: atDay(0, 18),
    lastNote: 'از طرف مشتری قبلی معرفی شده و هنوز تماس اول انجام نشده.',
    owner: 'ایمان',
  },
  {
    id: 4,
    name: 'رضا نادری',
    company: 'گروه مهاجرتی آوا',
    service: 'داشبورد پیگیری پرونده',
    source: 'phone',
    status: 'contacted',
    priority: 'medium',
    value: 78000000,
    followUpAt: atDay(-1, 11),
    lastNote: 'نیاز دارد وضعیت پرونده‌ها برای کارشناس‌ها شفاف شود.',
    owner: 'ایمان',
  },
  {
    id: 5,
    name: 'نسترن یوسفی',
    company: 'بوتیک رز',
    service: 'فروشگاه کوچک آنلاین',
    source: 'instagram',
    status: 'lost',
    priority: 'low',
    value: 26000000,
    followUpAt: '',
    lastNote: 'بودجه فعلی کافی نیست؛ شاید ماه آینده برگردد.',
    owner: 'ایمان',
  },
]

export function getInitialLeads() {
  return leads
}

const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()

export const salesActivities: SalesActivity[] = [
  {
    id: 1,
    leadId: 2,
    leadName: 'حامد شریفی',
    title: 'پروپوزال ارسال شد',
    description: 'برای آموزشگاه مسیر نو پیشنهاد قیمت ارسال شده است.',
    occurredAt: hoursAgo(2),
    tone: 'blue',
  },
  {
    id: 2,
    leadId: 1,
    leadName: 'مهسا رحیمی',
    title: 'تماس اولیه انجام شد',
    description: 'کلینیک آرامیس درباره زمان تحویل سوال دارد.',
    occurredAt: hoursAgo(5),
    tone: 'green',
  },
  {
    id: 3,
    leadId: 5,
    leadName: 'نسترن یوسفی',
    title: 'فرصت از دست رفت',
    description: 'بودجه فعلی بوتیک رز برای شروع پروژه کافی نبود.',
    occurredAt: hoursAgo(26),
    tone: 'orange',
  },
]

export function getInitialActivities() {
  return salesActivities
}

export function getDefaultSettings(): Settings {
  return {
    teamName: 'تیم فروش',
    ownerName: 'ایمان',
    dailyGoal: 6,
    showAlerts: true,
    compactCards: false,
  }
}
