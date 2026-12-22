import type { DashboardFiltersProps } from '@/types/dashboard'

export function DashboardFilters({ filters, services, min, max, onChange, onReset }: DashboardFiltersProps) {
  return <div className="filters">
    <select aria-label="Service" value={filters.service} onChange={e => onChange({ service: e.target.value })}>
      <option value="">All services</option>
      {services.map(name => <option key={name}>{name}</option>)}
    </select>
    <div className="search">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <circle cx="8" cy="8" r="5.7"/><path d="M12 12l5 5"/>
      </svg>
      <input type="search" aria-label="Search services" placeholder="Search services" value={filters.search}
        onChange={e => onChange({ search: e.target.value })}/>
    </div>
    {(['from', 'to'] as const).map(key => <label key={key}>{key}
      <input type="date" min={min} max={max} value={filters[key] || (key === 'from' ? min : max) || ''}
        onChange={e => onChange({ [key]: e.target.value })}/>
    </label>)}
    <button className="reset" disabled={!Object.values(filters).some(Boolean)} onClick={onReset}>Reset</button>
  </div>
}
