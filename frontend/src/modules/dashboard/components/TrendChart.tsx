import { useId, useState } from 'react'
import { dateLabel, format } from '@/utils/format'
import type { Metric, TrendChartProps } from '@/types/dashboard'
import { metrics } from '../metrics'
import { buildTrend } from '../utils/trend'

export function TrendChart({ days }: TrendChartProps) {
  const [metric, select] = useState<Metric>('errorRatePct')
  const [hover, setHover] = useState<number>()
  const gradient = useId()
  if (!days.length) return null
  const { start, span, top, points, segments } = buildTrend(days, metric)
  const active = points[hover ?? points.length - 1] ?? points[0]
  const labels = Math.min(5, span + 1)
  return <section className="panel trend">
    <div className="row">
      <h2>Daily trend</h2>
      <div className="tabs">{(Object.keys(metrics) as Metric[]).map(key =>
        <button key={key} aria-pressed={key === metric} onClick={() => select(key)}>{metrics[key]}</button>)}</div>
    </div>
    <div className="plot" onPointerLeave={() => setHover(undefined)}
      onPointerMove={event => {
        const rect = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width * 1000
        const nearest = points.reduce((a, b) => Math.abs(a.x - x) < Math.abs(b.x - x) ? a : b)
        setHover(points.indexOf(nearest))
      }}>
      {[0, 1, 2, 3, 4].map(i => {
        const number = top * (4 - i) / 4
        return <div className="gridline" key={i} style={{ top: i * 25 + '%' }}>
          <span>{metric === 'errorRatePct' ? format(metric, number) :
            (metric === 'costUsd' ? '$' : '') + number.toLocaleString('en-US', { notation: 'compact', maximumFractionDigits: 2 })}</span>
        </div>
      })}
      <svg viewBox="0 0 1000 180" preserveAspectRatio="none" role="img" aria-label={metrics[metric] + ' by day'}>
        <defs><linearGradient id={gradient} x2="0" y2="1">
          <stop stopColor="#087e75" stopOpacity=".19"/><stop offset="1" stopColor="#087e75" stopOpacity=".01"/>
        </linearGradient></defs>
        {segments.map(group => {
          const line = 'M' + group.map(p => p.x + ',' + p.y).join(' L')
          return <g key={group[0].offset}>
            <path d={line + ' V180 H' + group[0].x + ' Z'} fill={`url(#${gradient})`}/>
            <path d={line} fill="none" stroke="#087e75" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round"/>
          </g>
        })}
      </svg>
      {points.map(p => p.value !== null && <i key={p.offset} className={p === active ? 'dot active' : 'dot'}
        style={{ left: p.x / 10 + '%', top: p.y / 1.8 + '%' }}/>)}
      {hover !== undefined && <output style={{ left: Math.min(78, Math.max(22, active.x / 10)) + '%' }}>
        {dateLabel(active.day.date)} · {format(metric, active.value)}
      </output>}
      {Array.from({ length: labels }, (_, i) => {
        const fraction = labels === 1 ? 0.5 : i / (labels - 1)
        return <small key={i} style={{ left: fraction * 100 + '%' }}>
          {dateLabel(new Date(start + Math.round(fraction * span) * 86400000).toISOString())}
        </small>
      })}
    </div>
    <details><summary>Daily values</summary>
      <div className="daily">{days.map(day => <div key={day.date}>{dateLabel(day.date)} · {format(metric, day[metric])}</div>)}</div>
    </details>
  </section>
}
