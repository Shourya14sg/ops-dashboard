import { BadRequestException, Injectable } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cleanUsage, validDate } from './clean-usage';

export type Filters = {
  service?: string;
  search?: string;
  from?: string;
  to?: string;
};

@Injectable()
export class UsageDataLoader {
  readonly data = cleanUsage(JSON.parse(
    readFileSync(join(__dirname, '../../data/service-usage.json'), 'utf8'),
  ));

  records(filters: Filters) {
    for (const [key, value] of Object.entries(filters)) {
      if (!['service', 'search', 'from', 'to'].includes(key)
        || typeof value !== 'string' || !value.trim()) {
        throw new BadRequestException('Invalid filter: ' + key);
      }
    }
    const { from, to } = filters;
    if ((from && !validDate(from)) || (to && !validDate(to)) || (from && to && from > to)) {
      throw new BadRequestException('Use YYYY-MM-DD dates with from on or before to');
    }
    const service = filters.service?.trim().toLowerCase();
    const search = filters.search?.trim().toLowerCase();
    return this.data.rows.filter(row =>
      (!service || row.service === service) &&
      (!search || row.service.includes(search)) &&
      (!from || row.date >= from) && (!to || row.date <= to));
  }
}
