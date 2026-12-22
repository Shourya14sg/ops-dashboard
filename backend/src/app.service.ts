import { Injectable } from '@nestjs/common';
import { DashboardService } from './dashboard/dashboard.service';
import { InsightsService } from './insights/insights.service';
import { ServiceCatalogService } from './services/services.service';
import { TrendsService } from './trends/trends.service';
import { Filters, UsageDataLoader } from './usage/usage-data.loader';

@Injectable()
export class AppService {
  constructor(
    private readonly usage: UsageDataLoader,
    private readonly dashboard: DashboardService,
    private readonly catalog: ServiceCatalogService,
    private readonly trends: TrendsService,
    private readonly insights: InsightsService,
  ) {}

  getDashboard(filters: Filters) {
    const rows = this.usage.records(filters);
    return {
      summary: this.dashboard.summary(rows),
      services: this.catalog.list(rows),
      trends: this.trends.daily(rows),
      insights: this.insights.alerts(rows),
    };
  }

  getDataQuality() {
    return this.usage.data.quality;
  }
}
