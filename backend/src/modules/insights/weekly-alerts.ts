import { groupBy, summarize } from '../../common/metrics';
import type { Insight } from '../../types/api';
import type { Usage } from '../../types/usage';

// Compare complete calendar weeks ending on the last selected day.
export function insights(rows: Usage[]): Insight[] {
  const end = rows.at(-1)?.date;
  if (!end) return [];
  const daysAgo = (days: number) =>
    new Date(Date.parse(end) - days * 86400000).toISOString().slice(0, 10);
  const start = daysAgo(13);
  const middle = daysAgo(6);
  return groupBy(rows, 'service').flatMap(([service, records]): Insight[] => {
    const previous = records.filter(r => r.date >= start && r.date < middle);
    const current = records.filter(r => r.date >= middle);
    if (previous.length !== 7 || current.length !== 7) return [];
    const before = summarize(previous);
    const after = summarize(current);
    if (before.errorRatePct === null || after.errorRatePct === null) return [];

    // Compare the exact fractions against 0.5 percentage points (1/200).
    const denominator = BigInt(before.requests) * BigInt(after.requests);
    const increase = BigInt(after.errors) * BigInt(before.requests)
      - BigInt(before.errors) * BigInt(after.requests);
    if (increase * 200n < denominator) return [];
    const change = 100 * Number(increase) / Number(denominator);
    return [{
      service, type: 'rising-error-rate', previousStart: start, currentStart: middle, end,
      previousRatePct: before.errorRatePct, currentRatePct: after.errorRatePct,
      changePercentagePoints: Number(change.toFixed(4)),
    }];
  }).sort((a, b) => b.changePercentagePoints - a.changePercentagePoints);
}
