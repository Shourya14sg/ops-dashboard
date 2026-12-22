import { routes } from '../../config/paths';
import type { DashboardQuery } from '../../types/api';
import { Controller, Get, Query } from '@nestjs/common';
import { UsageDataLoader } from '../usage/usage-data.loader';
import { DashboardService } from './dashboard.service';

@Controller(routes.api)
export class DashboardController {
  constructor(
    private readonly service: DashboardService,
    private readonly usage: UsageDataLoader,
  ) {}

  @Get(routes.summary)
  summary(@Query() filters: DashboardQuery) {
    return this.service.summary(this.usage.records(filters));
  }
}
