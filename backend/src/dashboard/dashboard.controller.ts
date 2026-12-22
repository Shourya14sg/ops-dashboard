import { Controller, Get, Query } from '@nestjs/common';
import { Filters, UsageDataLoader } from '../usage/usage-data.loader';
import { DashboardService } from './dashboard.service';

@Controller('api/dashboard')
export class DashboardController {
  constructor(
    private readonly service: DashboardService,
    private readonly usage: UsageDataLoader,
  ) {}

  @Get('summary')
  summary(@Query() filters: Filters) {
    return this.service.summary(this.usage.records(filters));
  }
}
