import { cleanUsage } from './clean-usage';
import { UsageDataLoader } from './usage-data.loader';

const sample = {
  service: 'api', date: '2026-10-01', region: 'eu', requests: 10,
  errors: 1, p95_ms: 50, cost_usd: 2,
};

it('prefers canonical rows regardless of order and removes duplicates', () => {
  const result = cleanUsage([{ ...sample, service: 'API', requests: 50 }, sample, sample]);
  expect(result.rows).toEqual([sample]);
  expect(result.quality.issues.map(i => i.reason)).toContain('duplicate');
});

it('rejects bad dates and counts while preserving rows with missing measurements', () => {
  const result = cleanUsage([
    { ...sample, date: '2026-02-30' }, { ...sample, errors: 11 },
    { ...sample, cost_usd: -1, p95_ms: null },
  ]);
  expect(result.rows).toEqual([{ ...sample, cost_usd: null, p95_ms: null }]);
});

it('reports the missing gateway day without reassigning payments traffic', () => {
  const { quality } = new UsageDataLoader().data;
  expect(quality).toMatchObject({ inputRows: 241, acceptedRows: 239 });
  expect(quality.issues).toContainEqual({
    date: '2026-10-19', service: 'web-gateway', reason: 'missing service day',
  });
});
