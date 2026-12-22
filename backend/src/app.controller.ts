import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { Filters } from './usage/usage-data.loader';

@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('dashboard')
  dashboard(@Query() filters: Filters) {
    return this.appService.getDashboard(filters);
  }

  @Get('data-quality')
  quality() {
    return this.appService.getDataQuality();
  }
}
