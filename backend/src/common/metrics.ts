import type { Metrics } from '../types/api';
import type { Usage } from '../types/usage';

export function summarize(rows: Usage[]): Metrics {
  let requests = 0, errors = 0, cents = 0, costRows = 0;
  let latency = 0, latencyRows = 0;
  for (const row of rows) {
    requests += row.requests;
    errors += row.errors;
    if (row.cost_usd !== null) {
      cents += Math.round(row.cost_usd * 100);
      costRows++;
    }
    if (row.p95_ms !== null) {
      latency += row.p95_ms;
      latencyRows++;
    }
  }
  return {
    records: rows.length, requests, errors,
    errorRatePct: requests ? Number((100 * errors / requests).toFixed(4)) : null,
    costUsd: costRows ? cents / 100 : null,
    avgDailyP95Ms: latencyRows ? Number((latency / latencyRows).toFixed(2)) : null,
    costRows, latencyRows,
  };
}

export function groupBy(rows: Usage[], field: 'service' | 'date') {
  const groups = new Map<string, Usage[]>();
  for (const row of rows) {
    const key = row[field];
    const group = groups.get(key);
    if (group) group.push(row);
    else groups.set(key, [row]);
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
}
