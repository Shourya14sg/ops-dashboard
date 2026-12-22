import { Controller, Get, Query } from '@nestjs/common';
import { Filters, UsageDataLoader } from '../usage/usage-data.loader';
import { InsightsService } from './insights.service';

@Controller('api/insights')
export class InsightsController {
  constructor(
    private readonly service: InsightsService,
    private readonly usage: UsageDataLoader,
  ) {}

  @Get()
  alerts(@Query() filters: Filters) {
    return this.service.alerts(this.usage.records(filters));
  }
}
