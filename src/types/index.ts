export type LeadStatus = 'new' | 'contacted' | 'proposal' | 'won' | 'lost'

export type LeadPriority = 'low' | 'medium' | 'high'

export type LeadSource = 'instagram' | 'website' | 'referral' | 'phone'

export type LeadStatusFilter = LeadStatus | 'all'

export type LeadSourceFilter = LeadSource | 'all'

export type ActivityTone = 'green' | 'orange' | 'blue'

export type ToastType = 'success' | 'error' | 'info'

export type FollowUpState = 'overdue' | 'today' | 'upcoming' | 'none'

export type DashboardView =
  | 'dashboard'
  | 'customers'
  | 'followups'
  | 'reports'
  | 'settings'

export type Lead = {
  id: number
  name: string
  company: string
  service: string
  source: LeadSource
  status: LeadStatus
  priority: LeadPriority
  value: number
  /** زمان پیگیری بعدی به شکل `YYYY-MM-DDTHH:mm` (زمان محلی). خالی یعنی پیگیری ندارد. */
  followUpAt: string
  lastNote: string
  owner: string
}

export type NewLeadInput = Pick<
  Lead,
  'name' | 'company' | 'service' | 'source' | 'priority' | 'value' | 'followUpAt'
>

export type Settings = {
  teamName: string
  ownerName: string
  dailyGoal: number
  showAlerts: boolean
  compactCards: boolean
}

export type DashboardMetrics = {
  totalLeads: number
  openLeads: number
  hotLeads: number
  totalValue: number
  overdueCount: number
  todayCount: number
}

export type PipelineItem = {
  status: LeadStatus
  label: string
  count: number
  percent: number
}

export type SourceItem = {
  source: LeadSource
  label: string
  count: number
  percent: number
}

export type SalesActivity = {
  id: number
  leadId: number
  leadName: string
  title: string
  description: string
  /** زمان رویداد به شکل ISO برای محاسبه «چند دقیقه پیش» */
  occurredAt: string
  tone: ActivityTone
}

export type AppToast = {
  id: number
  message: string
  title: string
  type: ToastType
}

export type NewToastInput = Omit<AppToast, 'id'>
