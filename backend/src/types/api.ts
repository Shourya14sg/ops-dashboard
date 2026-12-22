export interface DashboardQuery {
  service?: string;
  search?: string;
  from?: string;
  to?: string;
}

export interface Metrics {
  records: number;
  requests: number;
  errors: number;
  errorRatePct: number | null;
  costUsd: number | null;
  costRows: number;
  avgDailyP95Ms: number | null;
  latencyRows: number;
}

export type ServiceMetrics = Metrics & { service: string };
export type Day = Metrics & { date: string };

export interface Insight {
  service: string;
  type: 'rising-error-rate';
  previousStart: string;
  currentStart: string;
  end: string;
  previousRatePct: number;
  currentRatePct: number;
  changePercentagePoints: number;
}

export interface Dashboard {
  summary: Metrics;
  services: ServiceMetrics[];
  trends: Day[];
  insights: Insight[];
}

export interface Issue {
  reason: string;
  row?: number;
  date?: string;
  service?: string;
}

export interface Quality {
  inputRows: number;
  acceptedRows: number;
  issues: Issue[];
}
