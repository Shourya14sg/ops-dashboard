import { endpoints } from '@/config/paths'
import { useApi } from '@/hooks/useApi'
import type { Quality } from '@/types/api'

export function DataQuality() {
  const { result, retry } = useApi<Quality>(endpoints.quality)
  if (result.status === 'loading') return <small>Loading data quality…</small>
  if (result.status === 'error') return <button onClick={retry}>Reload data quality report</button>

  const { acceptedRows, inputRows, issues } = result.data
  return <details>
    <summary>Data quality · {acceptedRows} of {inputRows} rows used across the full snapshot</summary>
    <p>Duplicate and conflicting rows are excluded. Missing measurements and negative cost are omitted only from the affected metric.</p>
    <ul>{issues.map((issue, i) =>
      <li key={i}>{issue.date} · {issue.service} · {issue.reason}</li>
    )}</ul>
  </details>
}
