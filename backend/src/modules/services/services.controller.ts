import { routes } from '../../config/paths';
import type { DashboardQuery } from '../../types/api';
import { Controller, Get, Param, Query } from '@nestjs/common';
import { UsageDataLoader } from '../usage/usage-data.loader';
import { ServiceCatalogService } from './services.service';

@Controller(routes.api)
export class ServicesController {
  constructor(
    private readonly service: ServiceCatalogService,
    private readonly usage: UsageDataLoader,
  ) {}

  @Get(routes.services)
  list(@Query() filters: DashboardQuery) {
    return this.service.list(this.usage.records(filters));
  }

  @Get(routes.serviceDetail)
  detail(@Param('name') name: string, @Query() filters: DashboardQuery) {
    return this.service.detail(name, filters);
  }
}
