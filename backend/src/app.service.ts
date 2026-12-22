import type { Dashboard, DashboardQuery, Quality } from './types/api';
import { Injectable } from '@nestjs/common';
import { DashboardService } from './modules/dashboard/dashboard.service';
import { InsightsService } from './modules/insights/insights.service';
import { ServiceCatalogService } from './modules/services/services.service';
import { TrendsService } from './modules/trends/trends.service';
import { UsageDataLoader } from './modules/usage/usage-data.loader';

@Injectable()
export class AppService {
  constructor(
    private readonly usage: UsageDataLoader,
    private readonly dashboard: DashboardService,
    private readonly catalog: ServiceCatalogService,
    private readonly trends: TrendsService,
    private readonly insights: InsightsService,
  ) {}

  getDashboard(filters: DashboardQuery): Dashboard {
    const rows = this.usage.records(filters);
    return {
      summary: this.dashboard.summary(rows),
      services: this.catalog.list(rows),
      trends: this.trends.daily(rows),
      insights: this.insights.alerts(rows),
    };
  }

  getDataQuality(): Quality {
    return this.usage.data.quality;
  }
}
