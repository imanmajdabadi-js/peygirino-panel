import { useMemo } from 'react'
import { useLeadStore } from '../store'
import type {
  DashboardMetrics,
  Lead,
  LeadSource,
  LeadStatus,
  PipelineItem,
  SourceItem,
} from '../types'
import {
  compareByFollowUp,
  getFollowUpState,
  getLeadScore,
  getSourceLabel,
  getStatusLabel,
  isOpenLead,
  isUrgentLead,
} from '../utils'

const pipelineStatuses: LeadStatus[] = [
  'new',
  'contacted',
  'proposal',
  'won',
  'lost',
]

const leadSources: LeadSource[] = ['instagram', 'website', 'referral', 'phone']

const byScoreThenFollowUp = (first: Lead, second: Lead) =>
  getLeadScore(second) - getLeadScore(first) ||
  compareByFollowUp(first, second)

export function useLeadDashboard() {
  const activeView = useLeadStore((state) => state.activeView)
  const activities = useLeadStore((state) => state.activities)
  const leads = useLeadStore((state) => state.leads)
  const search = useLeadStore((state) => state.search)
  const settings = useLeadStore((state) => state.settings)
  const statusFilter = useLeadStore((state) => state.statusFilter)
  const sourceFilter = useLeadStore((state) => state.sourceFilter)
  const setSearch = useLeadStore((state) => state.setSearch)
  const setStatusFilter = useLeadStore((state) => state.setStatusFilter)
  const setSourceFilter = useLeadStore((state) => state.setSourceFilter)
  const addLead = useLeadStore((state) => state.addLead)
  const updateLeadStatus = useLeadStore((state) => state.updateLeadStatus)
  const updateSettings = useLeadStore((state) => state.updateSettings)
  const resetFilters = useLeadStore((state) => state.resetFilters)
  const setActiveView = useLeadStore((state) => state.setActiveView)

  const now = useMemo(() => new Date(), [leads])

  const filteredLeads = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return leads
      .filter((lead) => {
        const matchesSearch =
          !normalizedSearch ||
          `${lead.name} ${lead.company} ${lead.service}`
            .toLowerCase()
            .includes(normalizedSearch)
        const matchesStatus =
          statusFilter === 'all' || lead.status === statusFilter
        const matchesSource =
          sourceFilter === 'all' || lead.source === sourceFilter

        return matchesSearch && matchesStatus && matchesSource
      })
      .sort(byScoreThenFollowUp)
  }, [leads, search, sourceFilter, statusFilter])

  const hasActiveFilters =
    Boolean(search.trim()) || statusFilter !== 'all' || sourceFilter !== 'all'

  const metrics = useMemo<DashboardMetrics>(() => {
    const openLeads = leads.filter(isOpenLead)

    return {
      totalLeads: leads.length,
      openLeads: openLeads.length,
      hotLeads: openLeads.filter((lead) => lead.priority === 'high').length,
      totalValue: openLeads.reduce((sum, lead) => sum + lead.value, 0),
      overdueCount: openLeads.filter(
        (lead) => getFollowUpState(lead.followUpAt, now) === 'overdue',
      ).length,
      todayCount: openLeads.filter((lead) => isUrgentLead(lead, now)).length,
    }
  }, [leads, now])

  const openByScore = useMemo(
    () => leads.filter(isOpenLead).sort(byScoreThenFollowUp),
    [leads],
  )

  const priorityLeads = useMemo(() => openByScore.slice(0, 3), [openByScore])

  const followUpLeads = useMemo(
    () =>
      openByScore
        .filter((lead) => lead.followUpAt !== '')
        .sort(compareByFollowUp)
        .slice(0, 6),
    [openByScore],
  )

  const riskLeads = useMemo(
    () =>
      openByScore
        .filter((lead) => lead.priority === 'high' || isUrgentLead(lead, now))
        .slice(0, 3),
    [openByScore, now],
  )

  const wonLeads = useMemo(
    () => leads.filter((lead) => lead.status === 'won'),
    [leads],
  )

  const lostLeads = useMemo(
    () => leads.filter((lead) => lead.status === 'lost'),
    [leads],
  )

  const pipelineItems = useMemo<PipelineItem[]>(() => {
    const totalCount = leads.length || 1

    return pipelineStatuses.map((status) => {
      const count = leads.filter((lead) => lead.status === status).length

      return {
        status,
        label: getStatusLabel(status),
        count,
        percent: Math.round((count / totalCount) * 100),
      }
    })
  }, [leads])

  const sourceItems = useMemo<SourceItem[]>(() => {
    const totalCount = leads.length || 1

    return leadSources.map((source) => {
      const count = leads.filter((lead) => lead.source === source).length

      return {
        source,
        label: getSourceLabel(source),
        count,
        percent: Math.round((count / totalCount) * 100),
      }
    })
  }, [leads])

  return {
    activeView,
    activities,
    addLead,
    filteredLeads,
    followUpLeads,
    hasActiveFilters,
    metrics,
    now,
    pipelineItems,
    priorityLeads,
    resetFilters,
    riskLeads,
    search,
    setActiveView,
    setSearch,
    setSourceFilter,
    setStatusFilter,
    settings,
    sourceFilter,
    sourceItems,
    statusFilter,
    updateLeadStatus,
    updateSettings,
    wonLeads,
    lostLeads,
  }
}

export type LeadDashboardData = ReturnType<typeof useLeadDashboard>
