import { insights, summarize } from './metrics';
import { UsageDataLoader } from '../usage/usage-data.loader';

const { rows } = new UsageDataLoader().data;

it('weights error rates by request volume and counts only valid measurements', () => {
  expect(summarize([
    { ...rows[0], requests: 10, errors: 5, cost_usd: null, p95_ms: 100 },
    { ...rows[1], requests: 90, errors: 0, cost_usd: 5, p95_ms: null },
  ])).toMatchObject({ errorRatePct: 5, costUsd: 5, avgDailyP95Ms: 100, costRows: 1, latencyRows: 1 });
});

it('does not invent rates or costs for missing data', () => {
  expect(summarize([])).toMatchObject({ errorRatePct: null, costUsd: null, avgDailyP95Ms: null });
  expect(summarize([{ ...rows[0], requests: 0, errors: 0 }]).errorRatePct).toBeNull();
});

it('flags search degradation only with two complete periods', () => {
  expect(insights(rows)).toMatchObject([{ service: 'search', end: '2026-10-30' }]);
  expect(insights(rows.filter(row => row.date !== '2026-10-20'))).toEqual([]);
});
