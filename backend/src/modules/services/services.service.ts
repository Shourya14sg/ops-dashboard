import type { DashboardQuery } from '../../types/api';
import { Injectable, NotFoundException } from '@nestjs/common';
import type { Usage } from '../../types/usage';
import { UsageDataLoader } from '../usage/usage-data.loader';
import { groupBy, summarize } from '../../common/metrics';

@Injectable()
export class ServiceCatalogService {
  constructor(private readonly usageLoader: UsageDataLoader) {}

  list(rows: Usage[]) {
    return groupBy(rows, 'service')
      .map(([service, rows]) => ({ service, ...summarize(rows) }));
  }

  detail(name: string, filters: DashboardQuery) {
    const service = name.trim().toLowerCase();
    if (!this.usageLoader.data.rows.some(row => row.service === service)) {
      throw new NotFoundException('Unknown service');
    }
    const records = this.usageLoader.records({ ...filters, service });
    return { service, summary: summarize(records), records };
  }
}
