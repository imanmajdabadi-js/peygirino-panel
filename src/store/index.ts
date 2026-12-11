import { create } from 'zustand'
import {
  getDefaultSettings,
  getInitialActivities,
  getInitialLeads,
} from '../services'
import type {
  ActivityTone,
  AppToast,
  DashboardView,
  Lead,
  LeadSourceFilter,
  LeadStatus,
  LeadStatusFilter,
  NewLeadInput,
  NewToastInput,
  SalesActivity,
  Settings,
} from '../types'
import { getNextNumberId, getStatusLabel } from '../utils'

const MAX_TOASTS = 3
const MAX_ACTIVITIES = 8

let toastSequence = 0

function nextToastId() {
  toastSequence += 1

  return toastSequence
}

function buildActivity(
  id: number,
  fields: Pick<SalesActivity, 'leadId' | 'leadName' | 'title' | 'description' | 'tone'>,
): SalesActivity {
  return { id, ...fields, occurredAt: new Date().toISOString() }
}

function getActivityTone(status: LeadStatus): ActivityTone {
  if (status === 'won') {
    return 'green'
  }

  if (status === 'lost') {
    return 'orange'
  }

  return 'blue'
}

type LeadStoreState = {
  activeView: DashboardView
  activities: SalesActivity[]
  leads: Lead[]
  search: string
  settings: Settings
  statusFilter: LeadStatusFilter
  sourceFilter: LeadSourceFilter
  toasts: AppToast[]
  removeToast: (toastId: number) => void
  setActiveView: (value: DashboardView) => void
  setSearch: (value: string) => void
  setStatusFilter: (value: LeadStatusFilter) => void
  setSourceFilter: (value: LeadSourceFilter) => void
  showToast: (toast: NewToastInput) => void
  addLead: (lead: NewLeadInput) => void
  updateLeadStatus: (leadId: number, status: LeadStatus) => void
  updateSettings: (patch: Partial<Settings>) => void
  resetFilters: () => void
}

export const useLeadStore = create<LeadStoreState>((set) => ({
  activeView: 'dashboard',
  activities: getInitialActivities(),
  leads: getInitialLeads(),
  search: '',
  settings: getDefaultSettings(),
  statusFilter: 'all',
  sourceFilter: 'all',
  toasts: [],
  removeToast: (toastId) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== toastId),
    })),
  setActiveView: (value) => set({ activeView: value }),
  setSearch: (value) => set({ search: value }),
  setStatusFilter: (value) => set({ statusFilter: value }),
  setSourceFilter: (value) => set({ sourceFilter: value }),
  showToast: (toast) =>
    set((state) => ({
      toasts: [{ ...toast, id: nextToastId() }, ...state.toasts].slice(
        0,
        MAX_TOASTS,
      ),
    })),
  addLead: (input) =>
    set((state) => {
      const leadId = getNextNumberId(state.leads)
      const newLead: Lead = {
        ...input,
        id: leadId,
        status: 'new',
        lastNote: 'تازه ثبت شده؛ اولین تماس هنوز انجام نشده.',
        owner: state.settings.ownerName,
      }
      const activity = buildActivity(getNextNumberId(state.activities), {
        leadId,
        leadName: newLead.name,
        title: 'فرصت جدید ثبت شد',
        description: `${newLead.company} برای ${newLead.service} ثبت شد.`,
        tone: 'blue',
      })
      const toast: AppToast = {
        id: nextToastId(),
        title: 'فرصت جدید ثبت شد',
        message: `${newLead.company} به لیست فرصت‌ها اضافه شد.`,
        type: 'success',
      }

      return {
        activities: [activity, ...state.activities].slice(0, MAX_ACTIVITIES),
        leads: [newLead, ...state.leads],
        toasts: [toast, ...state.toasts].slice(0, MAX_TOASTS),
      }
    }),
  updateLeadStatus: (leadId, status) =>
    set((state) => {
      const selectedLead = state.leads.find((lead) => lead.id === leadId)

      if (!selectedLead || selectedLead.status === status) {
        return {}
      }

      const activity = buildActivity(getNextNumberId(state.activities), {
        leadId,
        leadName: selectedLead.name,
        title: 'وضعیت فرصت تغییر کرد',
        description: `وضعیت ${selectedLead.company} به «${getStatusLabel(status)}» تغییر کرد.`,
        tone: getActivityTone(status),
      })
      const toast: AppToast = {
        id: nextToastId(),
        title: 'وضعیت به‌روزرسانی شد',
        message: `وضعیت ${selectedLead.name} به «${getStatusLabel(status)}» تغییر کرد.`,
        type: 'info',
      }

      return {
        activities: [activity, ...state.activities].slice(0, MAX_ACTIVITIES),
        leads: state.leads.map((lead) =>
          lead.id === leadId ? { ...lead, status } : lead,
        ),
        toasts: [toast, ...state.toasts].slice(0, MAX_TOASTS),
      }
    }),
  updateSettings: (patch) =>
    set((state) => ({ settings: { ...state.settings, ...patch } })),
  resetFilters: () =>
    set({
      search: '',
      statusFilter: 'all',
      sourceFilter: 'all',
    }),
}))
