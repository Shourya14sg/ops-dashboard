import { endpoints } from '@/config/paths'
import type { Filters } from '@/types/dashboard'

export const emptyFilters: Filters = { service: '', search: '', from: '', to: '' }

export function updateFilters(previous: Filters, change: Partial<Filters>): Filters {
  const next = { ...previous, ...change }
  if ('service' in change) next.search = ''
  else if ('search' in change) next.service = ''
  return next
}

export function dashboardPath(filters: Filters) {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(filters)) {
    if (value.trim()) params.set(key, value.trim())
  }
  return params.size ? endpoints.dashboard + '?' + params : endpoints.dashboard
}
