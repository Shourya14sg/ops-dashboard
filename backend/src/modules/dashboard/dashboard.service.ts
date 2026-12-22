import { Injectable } from '@nestjs/common';
import type { Usage } from '../../types/usage';
import { summarize } from '../../common/metrics';

@Injectable()
export class DashboardService {
  summary(rows: Usage[]) {
    return summarize(rows);
  }
}
