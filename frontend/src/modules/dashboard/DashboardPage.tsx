import { sections } from '@/config/paths'
import { dateLabel } from '@/utils/format'
import { DashboardFilters } from './components/DashboardFilters'
import { DataQuality } from './components/DataQuality'
import { Overview } from './components/Overview'
import { useDashboard } from './hooks/useDashboard'

export function DashboardPage() {
  const { filters, change, reset, invalid, snapshot, result, retry } = useDashboard()
  const min = snapshot?.trends[0]?.date
  const max = snapshot?.trends.at(-1)?.date

  function content() {
    if (invalid) return <p role="alert">Choose an end date on or after the start date.</p>
    if (result.status === 'loading') return <p role="status">Loading service data…</p>
    if (result.status === 'error') {
      return <p role="alert">Couldn’t load service data. <button onClick={retry}>Try again</button></p>
    }
    if (!result.data.summary.records) {
      return <p role="status">No matching records. <button onClick={reset}>Clear filters</button></p>
    }
    return <Overview data={result.data} onSelect={service => change({ service })} />
  }

  return <main className="wrap">
    <div className="row title">
      <h1>Service overview</h1>
      {min && max && <span className="period">Snapshot · {dateLabel(min)} – {dateLabel(max)}, {max.slice(0, 4)}</span>}
    </div>
    {snapshot && <DashboardFilters
      filters={filters} services={snapshot.services.map(row => row.service)}
      min={min} max={max} onChange={change} onReset={reset}
    />}
    {content()}
    <section id={sections.quality}><DataQuality /></section>
  </main>
}
