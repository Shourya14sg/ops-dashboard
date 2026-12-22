export interface Usage {
  date: string;
  service: string;
  region: string;
  requests: number;
  errors: number;
  p95_ms: number | null;
  cost_usd: number | null;
}

interface Issue {
  reason: string;
  row?: number;
  date?: string;
  service?: string;
}

export function validDate(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && Number.isFinite(Date.parse(value))
    && new Date(value).toISOString().slice(0, 10) === value;
}

function nonNegative(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export function cleanUsage(input: unknown) {
  if (!Array.isArray(input)) throw new Error('Expected an array of usage records');
  const issues: Issue[] = [];
  const rows: Usage[] = [];
  const seen = new Set<string>();
  const dates = new Set<string>();
  const services = new Set<string>();

  // Prefer the canonical spelling when a second label collides on the same day.
  const candidates: { record: Usage; row: number; canonical: boolean }[] = [];
  input.forEach((item, index) => {
    const row = index + 1;
    const { date, service, region, requests, errors, p95_ms, cost_usd } = item ?? {};
    if (!validDate(date) || typeof service !== 'string' || !service.trim()
      || typeof region !== 'string' || !region.trim()) {
      issues.push({ row, reason: 'invalid identity' });
      return;
    }
    const name = service.trim().toLowerCase();
    dates.add(date);
    services.add(name);
    const context = { row, date, service };
    if (!nonNegative(requests) || !Number.isSafeInteger(requests)
      || !nonNegative(errors) || !Number.isSafeInteger(errors) || errors > requests) {
      issues.push({ ...context, reason: 'invalid counts' });
      return;
    }
    if (!nonNegative(p95_ms)) issues.push({ ...context, reason: 'invalid or missing latency' });
    if (!nonNegative(cost_usd)) issues.push({ ...context, reason: 'invalid or missing cost' });
    if (name !== service) issues.push({ ...context, reason: 'noncanonical service name' });
    candidates.push({
      row, canonical: name === service,
      record: {
        date, service: name, region, requests, errors,
        p95_ms: nonNegative(p95_ms) ? p95_ms : null,
        cost_usd: nonNegative(cost_usd) ? cost_usd : null,
      },
    });
  });

  const unique = new Set<string>();
  candidates.sort((a, b) => Number(b.canonical) - Number(a.canonical));
  for (const { record, row } of candidates) {
    const { date, service } = record;
    const key = date + '/' + service;
    const fingerprint = JSON.stringify(record);
    if (seen.has(key)) {
      const reason = unique.has(fingerprint) ? 'duplicate' : 'conflicting service day';
      issues.push({ row, date, service, reason });
      continue;
    }
    unique.add(fingerprint);
    seen.add(key);
    rows.push(record);
  }
  for (const date of dates) {
    for (const service of services) {
      if (!seen.has(date + '/' + service)) issues.push({ date, service, reason: 'missing service day' });
    }
  }
  rows.sort((a, b) => a.date.localeCompare(b.date) || a.service.localeCompare(b.service));
  return { rows, quality: { inputRows: input.length, acceptedRows: rows.length, issues } };
}
