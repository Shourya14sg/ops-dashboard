import { routes } from '../../config/paths';
import type { DashboardQuery } from '../../types/api';
import { Controller, Get, Query } from '@nestjs/common';
import { UsageDataLoader } from '../usage/usage-data.loader';
import { InsightsService } from './insights.service';

@Controller(routes.api)
export class InsightsController {
  constructor(
    private readonly service: InsightsService,
    private readonly usage: UsageDataLoader,
  ) {}

  @Get(routes.insights)
  alerts(@Query() filters: DashboardQuery) {
    return this.service.alerts(this.usage.records(filters));
  }
}
