import { Injectable } from '@nestjs/common';
import type { Usage } from '../../types/usage';
import { groupBy, summarize } from '../../common/metrics';

@Injectable()
export class TrendsService {
  daily(rows: Usage[]) {
    return groupBy(rows, 'date')
      .map(([date, rows]) => ({ date, ...summarize(rows) }));
  }
}
