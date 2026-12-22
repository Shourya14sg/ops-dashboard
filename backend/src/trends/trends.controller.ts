import { Controller, Get, Query } from '@nestjs/common';
import { Filters, UsageDataLoader } from '../usage/usage-data.loader';
import { TrendsService } from './trends.service';

@Controller('api/trends')
export class TrendsController {
  constructor(
    private readonly service: TrendsService,
    private readonly usage: UsageDataLoader,
  ) {}

  @Get()
  daily(@Query() filters: Filters) {
    return this.service.daily(this.usage.records(filters));
  }
}
