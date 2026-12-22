import { Injectable } from '@nestjs/common';
import { Usage } from '../usage/clean-usage';
import { groupBy, summarize } from '../dashboard/metrics';

@Injectable()
export class TrendsService {
  daily(rows: Usage[]) {
    return groupBy(rows, 'date')
      .map(([date, rows]) => ({ date, ...summarize(rows) }));
  }
}
