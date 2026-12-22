import type { Day } from '@/types/api'
import type { Metric } from '@/types/dashboard'

export function buildTrend(days: Day[], metric: Metric) {
  const start = Date.parse(days[0].date)
  const span = (Date.parse(days[days.length - 1].date) - start) / 86400000
  const peak = Math.max(...days.map(d => d[metric] ?? 0))
  const unit = 10 ** Math.floor(Math.log10(peak || 1) - 1)
  const top = Math.ceil((peak || 1) / (4 * unit)) * 4 * unit
  const points = days.map(day => {
    const offset = (Date.parse(day.date) - start) / 86400000
    const value = day[metric]
    return { day, offset, value, x: span ? offset / span * 1000 : 500, y: 180 * (1 - (value ?? 0) / top) }
  })
  // An absent service day or measurement breaks the line.
  const segments: (typeof points)[] = []
  for (const point of points) {
    if (point.value === null) continue
    const last = segments.at(-1)
    if (last && last[last.length - 1].offset + 1 === point.offset) last.push(point)
    else segments.push([point])
  }
  return { start, span, top, points, segments }
}
