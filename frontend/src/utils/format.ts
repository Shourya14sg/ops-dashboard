import type { Metric } from '@/types/dashboard'

export function format(key: Metric, value: number | null) {
  if (value === null) return '—'
  if (key === 'errorRatePct') return value.toFixed(2) + '%'
  if (key === 'requests') return value.toLocaleString('en-US')
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export function dateLabel(day: string) {
  return new Date(day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
}
