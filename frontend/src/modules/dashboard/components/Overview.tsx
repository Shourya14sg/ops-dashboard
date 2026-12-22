import type { OverviewProps } from '@/types/dashboard'
import { MetricCard } from '@/components/MetricCard'
import { format } from '@/utils/format'
import { InsightAlert } from './InsightAlert'
import { ServiceTable } from './ServiceTable'
import { TrendChart } from './TrendChart'

export function Overview({ data, onSelect }: OverviewProps) {
  const { summary, trends, services, insights } = data
  const serviceCount = services.length + (services.length === 1 ? ' service' : ' services')
  const dayCount = trends.length + (trends.length === 1 ? ' reporting day' : ' reporting days')
  const costDetail = summary.costRows < summary.records
    ? `Partial · ${summary.costRows} of ${summary.records} rows priced`
    : 'USD · All reported costs'

  return <>
    <div className="cards">
      <MetricCard label="Requests" value={format('requests', summary.requests)}
        detail={serviceCount + ' · ' + dayCount} />
      <MetricCard label="Error rate" value={format('errorRatePct', summary.errorRatePct)}
        detail={format('requests', summary.errors) + ' failed requests'} />
      <MetricCard label="Total cost" value={format('costUsd', summary.costUsd)} detail={costDetail} />
    </div>
    {insights.map(insight =>
      <InsightAlert key={insight.service} insight={insight} onInspect={services.length > 1 ? onSelect : undefined} />
    )}
    <TrendChart days={trends} />
    <ServiceTable services={services} onSelect={onSelect} />
  </>
}
