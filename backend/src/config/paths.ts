import { resolve } from 'node:path';

export const usageFile = resolve(__dirname, '../../data/service-usage.json');

export const routes = {
  api: 'api',
  dashboard: 'dashboard',
  summary: 'dashboard/summary',
  services: 'services',
  serviceDetail: 'services/:name',
  trends: 'trends',
  insights: 'insights',
  quality: 'data-quality',
} as const;
