import { Injectable } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { usageFile } from '../../config/paths';
import type { DashboardQuery } from '../../types/api';
import { cleanUsage } from './clean-usage';
import { filterUsage } from './filter-usage';

@Injectable()
export class UsageDataLoader {
  readonly data = cleanUsage(JSON.parse(readFileSync(usageFile, 'utf8')));

  records(filters: DashboardQuery) {
    return filterUsage(this.data.rows, filters);
  }
}
