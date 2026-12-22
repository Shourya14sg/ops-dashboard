import { Injectable } from '@nestjs/common';
import type { Usage } from '../../types/usage';
import { insights } from './weekly-alerts';

@Injectable()
export class InsightsService {
  alerts(rows: Usage[]) {
    return insights(rows);
  }
}
