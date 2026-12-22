import { Test } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppModule } from './app.module';
import { DashboardController } from './modules/dashboard/dashboard.controller';
import { InsightsController } from './modules/insights/insights.controller';
import { ServicesController } from './modules/services/services.controller';
import { TrendsController } from './modules/trends/trends.controller';
import { UsageDataLoader } from './modules/usage/usage-data.loader';

it('combines all four dashboard sections with a single filter pass', async () => {
  const app = await Test.createTestingModule({ imports: [AppModule] }).compile();
  try {
    const filters = { service: 'search', from: '2026-10-17' };
    const records = jest.spyOn(app.get(UsageDataLoader), 'records');
    const result = app.get(AppController).dashboard(filters);
    expect(records).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      summary: app.get(DashboardController).summary(filters),
      services: app.get(ServicesController).list(filters),
      trends: app.get(TrendsController).daily(filters),
      insights: app.get(InsightsController).alerts(filters),
    });
    expect(result.summary.records).toBe(14);
  } finally {
    await app.close();
  }
});
