import { routes } from './config/paths';
import type { DashboardQuery } from './types/api';
import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller(routes.api)
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get(routes.dashboard)
  dashboard(@Query() filters: DashboardQuery) {
    return this.appService.getDashboard(filters);
  }

  @Get(routes.quality)
  quality() {
    return this.appService.getDataQuality();
  }
}
