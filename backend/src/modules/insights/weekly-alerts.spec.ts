import { insights } from './weekly-alerts';
import { UsageDataLoader } from '../usage/usage-data.loader';

const { rows } = new UsageDataLoader().data;

it('flags search degradation only with two complete periods', () => {
  expect(insights(rows)).toMatchObject([{ service: 'search', end: '2026-10-30' }]);
  expect(insights(rows.filter(row => row.date !== '2026-10-20'))).toEqual([]);
});
