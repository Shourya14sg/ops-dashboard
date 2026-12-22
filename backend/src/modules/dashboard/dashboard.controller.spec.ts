import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from '../../app.controller';
import { InsightsController } from '../insights/insights.controller';
import { ServicesController } from '../services/services.controller';
import { TrendsController } from '../trends/trends.controller';
import { AppModule } from '../../app.module';
import { DashboardController } from './dashboard.controller';

let app: TestingModule;
let api: DashboardController;

beforeAll(async () => {
  app = await Test.createTestingModule({ imports: [AppModule] }).compile();
  api = app.get(DashboardController);
});
afterAll(async () => { await app.close(); });

it('serves all services, days and quality counts', () => {
  expect(app.get(ServicesController).list({})).toHaveLength(8);
  expect(app.get(TrendsController).daily({})).toHaveLength(30);
  expect(api.summary({}).records).toBe(app.get(AppController).quality().acceptedRows);
  expect(app.get(InsightsController).alerts({})[0].service).toBe('search');
});

it('combines inclusive dates, exact service filters and substring search', () => {
  const range = { from: '2026-10-01', to: '2026-10-02' };
  expect(app.get(ServicesController).list({ ...range, search: 'API' })).toHaveLength(2);
  const detail = app.get(ServicesController).detail('AUTH-api', range);
  expect(detail.records).toHaveLength(2);
  expect(detail.summary).toEqual(api.summary({ ...range, service: 'auth-api' }));
  expect(app.get(TrendsController).daily({ search: 'unknown' })).toEqual([]);
});

it('rejects missing services and invalid filters', () => {
  expect(() => app.get(ServicesController).detail('unknown', {})).toThrow(NotFoundException);
  expect(() => api.summary({ from: '2026-02-29' })).toThrow(BadRequestException);
  expect(() => api.summary({ from: '2026-10-02', to: '2026-10-01' })).toThrow(BadRequestException);
  expect(() => api.summary({ service: ' ' })).toThrow(BadRequestException);
});
