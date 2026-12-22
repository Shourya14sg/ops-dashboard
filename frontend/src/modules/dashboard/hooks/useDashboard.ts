import { useEffect, useState } from 'react'
import { endpoints } from '@/config/paths'
import { useApi } from '@/hooks/useApi'
import type { Dashboard } from '@/types/api'
import type { Filters } from '@/types/dashboard'
import { dashboardPath, emptyFilters, updateFilters } from '../utils/filters'

export function useDashboard() {
  const [filters, setFilters] = useState(emptyFilters)
  const [snapshot, setSnapshot] = useState<Dashboard>()
  const invalid = Boolean(filters.from && filters.to && filters.from > filters.to)
  const path = invalid ? null : dashboardPath(filters)
  const { result, retry } = useApi<Dashboard>(path, filters.search ? 180 : 0)

  // Keep every filter option available while viewing a subset of the data.
  useEffect(() => {
    if (path === endpoints.dashboard && result.status === 'ready') setSnapshot(result.data)
  }, [path, result])

  function change(update: Partial<Filters>) {
    setFilters(previous => updateFilters(previous, update))
  }

  return { filters, change, reset: () => setFilters(emptyFilters), invalid, snapshot, result, retry }
}
