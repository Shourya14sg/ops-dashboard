import { Controller, Get, Param, Query } from '@nestjs/common';
import { Filters, UsageDataLoader } from '../usage/usage-data.loader';
import { ServiceCatalogService } from './services.service';

@Controller('api/services')
export class ServicesController {
  constructor(
    private readonly service: ServiceCatalogService,
    private readonly usage: UsageDataLoader,
  ) {}

  @Get()
  list(@Query() filters: Filters) {
    return this.service.list(this.usage.records(filters));
  }

  @Get(':name')
  detail(@Param('name') name: string, @Query() filters: Filters) {
    return this.service.detail(name, filters);
  }
}
