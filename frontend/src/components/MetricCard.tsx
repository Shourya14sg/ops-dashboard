import type { MetricCardProps } from '@/types/components'
export function MetricCard({ label, value, detail }: MetricCardProps) {
  return <article>
    <span>{label}</span>
    <strong>{value}</strong>
    <small>{detail}</small>
  </article>
}
