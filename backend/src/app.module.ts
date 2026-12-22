import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { InsightsModule } from './modules/insights/insights.module';
import { ServicesModule } from './modules/services/services.module';
import { TrendsModule } from './modules/trends/trends.module';
import { UsageModule } from './modules/usage/usage.module';

@Module({
  imports: [UsageModule, DashboardModule, ServicesModule, TrendsModule, InsightsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
