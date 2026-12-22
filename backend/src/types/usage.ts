export interface Usage {
  date: string;
  service: string;
  region: string;
  requests: number;
  errors: number;
  p95_ms: number | null;
  cost_usd: number | null;
}

export interface UsageCandidate {
  record: Usage;
  row: number;
  canonical: boolean;
}
