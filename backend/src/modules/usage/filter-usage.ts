import { BadRequestException } from '@nestjs/common';
import type { DashboardQuery } from '../../types/api';
import type { Usage } from '../../types/usage';
import { validDate } from './valid-date';

const filterKeys = new Set<keyof DashboardQuery>(['service', 'search', 'from', 'to']);

export function filterUsage(rows: Usage[], filters: DashboardQuery) {
  for (const [key, value] of Object.entries(filters)) {
    if (!filterKeys.has(key as keyof DashboardQuery)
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
  return rows.filter(row =>
    (!service || row.service === service) &&
    (!search || row.service.includes(search)) &&
    (!from || row.date >= from) && (!to || row.date <= to));
}
