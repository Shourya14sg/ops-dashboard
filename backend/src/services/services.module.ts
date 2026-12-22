import { UsageModule } from '../usage/usage.module';
import { Module } from '@nestjs/common';
import { ServicesController } from './services.controller';
import { ServiceCatalogService } from './services.service';

@Module({
  imports: [UsageModule],
  controllers: [ServicesController],
  providers: [ServiceCatalogService],
  exports: [ServiceCatalogService],
})
export class ServicesModule {}
