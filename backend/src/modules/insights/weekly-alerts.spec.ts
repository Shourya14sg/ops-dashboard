import { insights } from './weekly-alerts';
import { UsageDataLoader } from '../usage/usage-data.loader';

const { rows } = new UsageDataLoader().data;

it('flags search degradation only with two complete periods', () => {
  expect(insights(rows)).toMatchObject([{ service: 'search', end: '2026-10-30' }]);
  expect(insights(rows.filter(row => row.date !== '2026-10-20'))).toEqual([]);
});

it('uses the unrounded rate change at the 0.5 percentage point threshold', () => {
  const days = rows.filter(row => row.service === 'search').slice(0, 14);
  const series = (errors: number) => days.map((row, i) => ({
    ...row, requests: 10_000_000, errors: i < 7 ? 10_000 : errors,
  }));
  expect(insights(series(59_999))).toEqual([]);
  expect(insights(series(60_000))).toMatchObject([{ changePercentagePoints: 0.5 }]);
});
