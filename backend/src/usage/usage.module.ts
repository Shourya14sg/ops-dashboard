import { Module } from '@nestjs/common';
import { UsageDataLoader } from './usage-data.loader';

@Module({
  providers: [UsageDataLoader],
  exports: [UsageDataLoader],
})
export class UsageModule {}
