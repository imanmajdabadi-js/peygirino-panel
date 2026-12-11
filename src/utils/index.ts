import type {
  FollowUpState,
  Lead,
  LeadPriority,
  LeadSource,
  LeadStatus,
} from '../types'

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export function formatPrice(value: number) {
  return `${new Intl.NumberFormat('fa-IR').format(value)} تومان`
}

const statusLabels: Record<LeadStatus, string> = {
  new: 'جدید',
  contacted: 'تماس گرفته شده',
  proposal: 'پروپوزال',
  won: 'برنده شده',
  lost: 'از دست رفته',
}

const priorityLabels: Record<LeadPriority, string> = {
  low: 'کم',
  medium: 'متوسط',
  high: 'بالا',
}

const sourceLabels: Record<LeadSource, string> = {
  instagram: 'اینستاگرام',
  website: 'وب‌سایت',
  referral: 'معرفی',
  phone: 'تماس تلفنی',
}

export function getStatusLabel(status: LeadStatus) {
  return statusLabels[status]
}

export function getPriorityLabel(priority: LeadPriority) {
  return priorityLabels[priority]
}

export function getSourceLabel(source: LeadSource) {
  return sourceLabels[source]
}

export function isOpenLead(lead: Lead) {
  return lead.status !== 'won' && lead.status !== 'lost'
}

export function getLeadScore(lead: Lead) {
  const priorityScore: Record<LeadPriority, number> = {
    low: 1,
    medium: 2,
    high: 3,
  }
  const statusScore: Record<LeadStatus, number> = {
    new: 2,
    contacted: 3,
    proposal: 4,
    won: 0,
    lost: 0,
  }

  return priorityScore[lead.priority] + statusScore[lead.status]
}

export function getNextNumberId(items: { id: number }[]) {
  if (items.length === 0) {
    return 1
  }

  return Math.max(...items.map((item) => item.id)) + 1
}

/** مقدار input از نوع datetime-local را می‌سازد (زمان محلی بدون منطقه زمانی). */
export function toDateTimeLocal(date: Date) {
  const pad = (value: number) => String(value).padStart(2, '0')

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function isValidDateTime(value: string) {
  return value !== '' && !Number.isNaN(new Date(value).getTime())
}

export function getFollowUpState(followUpAt: string, now: Date): FollowUpState {
  if (!isValidDateTime(followUpAt)) {
    return 'none'
  }

  const dueDate = new Date(followUpAt)
  const startOfToday = new Date(now)
  startOfToday.setHours(0, 0, 0, 0)
  const startOfTomorrow = new Date(startOfToday)
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1)

  if (dueDate < startOfToday) {
    return 'overdue'
  }

  if (dueDate < startOfTomorrow) {
    return 'today'
  }

  return 'upcoming'
}

const followUpLabels: Record<FollowUpState, string> = {
  overdue: 'عقب‌افتاده',
  today: 'امروز',
  upcoming: 'در ادامه',
  none: 'بدون پیگیری',
}

export function getFollowUpLabel(state: FollowUpState) {
  return followUpLabels[state]
}

export function formatFollowUp(followUpAt: string) {
  if (!isValidDateTime(followUpAt)) {
    return 'بدون پیگیری'
  }

  return new Intl.DateTimeFormat('fa-IR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(followUpAt))
}

/** لید باز که پیگیری‌اش امروز یا عقب‌افتاده است. */
export function isUrgentLead(lead: Lead, now: Date) {
  if (!isOpenLead(lead)) {
    return false
  }

  const state = getFollowUpState(lead.followUpAt, now)

  return state === 'overdue' || state === 'today'
}

/** پیگیری‌های زودتر اول بیایند؛ موارد بدون زمان آخر لیست قرار می‌گیرند. */
export function compareByFollowUp(first: Lead, second: Lead) {
  if (!isValidDateTime(first.followUpAt)) {
    return 1
  }

  if (!isValidDateTime(second.followUpAt)) {
    return -1
  }

  return (
    new Date(first.followUpAt).getTime() - new Date(second.followUpAt).getTime()
  )
}

const relativeTimeFormat = new Intl.RelativeTimeFormat('fa', { numeric: 'auto' })

export function formatRelativeTime(isoDate: string, now: Date) {
  const diffMinutes = Math.round(
    (new Date(isoDate).getTime() - now.getTime()) / 60_000,
  )

  if (Math.abs(diffMinutes) < 60) {
    return relativeTimeFormat.format(diffMinutes, 'minute')
  }

  const diffHours = Math.round(diffMinutes / 60)

  if (Math.abs(diffHours) < 24) {
    return relativeTimeFormat.format(diffHours, 'hour')
  }

  return relativeTimeFormat.format(Math.round(diffHours / 24), 'day')
}
