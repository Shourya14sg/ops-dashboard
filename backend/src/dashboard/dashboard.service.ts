import { Injectable } from '@nestjs/common';
import { Usage } from '../usage/clean-usage';
import { summarize } from './metrics';

@Injectable()
export class DashboardService {
  summary(rows: Usage[]) {
    return summarize(rows);
  }
}
