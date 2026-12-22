import type { InsightAlertProps } from '@/types/dashboard'
import { dateLabel, format } from '@/utils/format'

export function InsightAlert({ insight, onInspect }: InsightAlertProps) {
  const { service, previousRatePct, currentRatePct, previousStart, end } = insight
  return <aside>
    <b aria-hidden="true">!</b>
    <div>
      <strong>{service} error rate is rising</strong>
      <div>
        {format('errorRatePct', previousRatePct)} → {format('errorRatePct', currentRatePct)}
        {' across consecutive weeks, '}{dateLabel(previousStart)} – {dateLabel(end)}
      </div>
    </div>
    {onInspect && <button onClick={() => onInspect(service)}>Inspect {service} →</button>}
  </aside>
}
