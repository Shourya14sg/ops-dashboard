export interface Metrics {
  records: number
  requests: number
  errors: number
  costRows: number
  costUsd: number | null
  errorRatePct: number | null
  avgDailyP95Ms: number | null
}
export type Day = Metrics & { date: string }
export interface Dashboard {
  summary: Metrics
  services: (Metrics & { service: string })[]
  trends: Day[]
  insights: {
    service: string
    previousRatePct: number
    currentRatePct: number
    previousStart: string
    end: string
  }[]
}
export interface Quality {
  inputRows: number
  acceptedRows: number
  issues: { reason: string; date?: string; service?: string; row?: number }[]
}
