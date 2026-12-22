import { Injectable, NotFoundException } from '@nestjs/common';
import { Usage } from '../usage/clean-usage';
import { Filters, UsageDataLoader } from '../usage/usage-data.loader';
import { groupBy, summarize } from '../dashboard/metrics';

@Injectable()
export class ServiceCatalogService {
  constructor(private readonly usageLoader: UsageDataLoader) {}

  list(rows: Usage[]) {
    return groupBy(rows, 'service')
      .map(([service, rows]) => ({ service, ...summarize(rows) }));
  }

  detail(name: string, filters: Filters) {
    const service = name.trim().toLowerCase();
    if (!this.usageLoader.data.rows.some(row => row.service === service)) {
      throw new NotFoundException('Unknown service');
    }
    const records = this.usageLoader.records({ ...filters, service });
    return { service, summary: summarize(records), records };
  }
}
