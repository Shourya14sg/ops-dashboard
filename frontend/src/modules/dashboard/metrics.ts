import type { Metric } from '@/types/dashboard'

export const metrics: Record<Metric, string> = {
  errorRatePct: 'Error rate',
  requests: 'Requests',
  costUsd: 'Cost',
}
