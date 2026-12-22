import { Injectable } from '@nestjs/common';
import { Usage } from '../usage/clean-usage';
import { insights } from '../dashboard/metrics';

@Injectable()
export class InsightsService {
  alerts(rows: Usage[]) {
    return insights(rows);
  }
}
