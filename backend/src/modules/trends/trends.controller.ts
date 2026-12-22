import { routes } from '../../config/paths';
import type { DashboardQuery } from '../../types/api';
import { Controller, Get, Query } from '@nestjs/common';
import { UsageDataLoader } from '../usage/usage-data.loader';
import { TrendsService } from './trends.service';

@Controller(routes.api)
export class TrendsController {
  constructor(
    private readonly service: TrendsService,
    private readonly usage: UsageDataLoader,
  ) {}

  @Get(routes.trends)
  daily(@Query() filters: DashboardQuery) {
    return this.service.daily(this.usage.records(filters));
  }
}
