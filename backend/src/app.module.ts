import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DashboardModule } from './dashboard/dashboard.module';
import { InsightsModule } from './insights/insights.module';
import { ServicesModule } from './services/services.module';
import { TrendsModule } from './trends/trends.module';
import { UsageModule } from './usage/usage.module';

@Module({
  imports: [UsageModule, DashboardModule, ServicesModule, TrendsModule, InsightsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
