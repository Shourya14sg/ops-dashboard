import { Usage } from '../usage/clean-usage';

export function summarize(rows: Usage[]) {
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

// Compare complete calendar weeks ending on the last selected day.
export function insights(rows: Usage[]) {
  const end = rows.at(-1)?.date;
  if (!end) return [];
  const daysAgo = (days: number) =>
    new Date(Date.parse(end) - days * 86400000).toISOString().slice(0, 10);
  const start = daysAgo(13);
  const middle = daysAgo(6);
  return groupBy(rows, 'service').flatMap(([service, records]) => {
    const previous = records.filter(r => r.date >= start && r.date < middle);
    const current = records.filter(r => r.date >= middle);
    if (previous.length !== 7 || current.length !== 7) return [];
    const before = summarize(previous).errorRatePct;
    const after = summarize(current).errorRatePct;
    if (before === null || after === null || after - before < 0.5) return [];
    return [{
      service, type: 'rising-error-rate', previousStart: start, currentStart: middle, end,
      previousRatePct: before, currentRatePct: after,
      changePercentagePoints: Number((after - before).toFixed(4)),
    }];
  }).sort((a, b) => b.changePercentagePoints - a.changePercentagePoints);
}
