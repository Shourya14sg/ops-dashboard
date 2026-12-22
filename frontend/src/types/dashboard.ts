import type { Dashboard, Day } from './api'

export type Filters = Record<'service' | 'search' | 'from' | 'to', string>
export type Metric = 'requests' | 'costUsd' | 'errorRatePct'

export interface DashboardFiltersProps {
  filters: Filters
  services: string[]
  min?: string
  max?: string
  onChange: (change: Partial<Filters>) => void
  onReset: () => void
}

export interface OverviewProps {
  data: Dashboard
  onSelect: (service: string) => void
}

export interface InsightAlertProps {
  insight: Dashboard['insights'][number]
  onInspect?: (service: string) => void
}

export interface ServiceTableProps {
  services: Dashboard['services']
  onSelect: (service: string) => void
}

export interface TrendChartProps {
  days: Day[]
}
