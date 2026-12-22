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
