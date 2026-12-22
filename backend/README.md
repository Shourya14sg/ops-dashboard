# Ops Dashboard API

The NestJS 11 singleton `UsageDataLoader` reads and cleans the [usage snapshot](data/service-usage.json) once at startup. It runs in memory without a database. Use Node.js 20 or newer and npm.

```sh
cd backend
npm ci
npm start
```

Open [the summary](http://localhost:5001/api/dashboard/summary). Set `PORT` to change the port. Use `npm run start:dev` for watch mode, `npm test` for Jest and `npm run build` to compile. Keep the data directory next to the compiled dist directory.

## Read-only endpoints

| GET path | Result |
| --- | --- |
| /api/dashboard | Summary, services, trends and insights for one filtered dataset |
| /api/dashboard/summary | Totals, error rate and measurement coverage |
| /api/services | Metrics by service |
| /api/services/:name | One service's summary and daily records |
| /api/trends | Metrics by day |
| /api/insights | Services with rising error rates |
| /api/data-quality | Whole snapshot counts and issues with one-based row numbers |

Use `service` for an exact match, `search` for a substring, and `from` and `to` for inclusive dates. Names are case-insensitive. The detail path sets the service. Quality always covers the full snapshot. Invalid filters return 400 and unknown detail paths return 404.

```sh
curl 'http://localhost:5001/api/trends?service=search&from=2026-10-24&to=2026-10-30'
```

## Data decisions

- `src/modules/usage` expects one record per service per day. It keeps 239 of 241 rows. It drops the October 12 duplicate and prefers the canonical payments row over the conflicting October 19 spelling. The missing gateway day remains a gap.
- Two missing P95 values and one negative cost become null. Other fields still count. Cost sums valid cents only, so the reported $16,713.25 is partial. Check `costRows` and `latencyRows` against `records`.
- `src/common/metrics.ts` divides total errors by total requests and multiplies by 100. Zero traffic yields a null rate. `avgDailyP95Ms` averages available service-day P95 values and cannot represent an overall percentile.
- Insights compare the last seven days ending on the latest matching record with the preceding seven. Both weeks must be complete. An increase of at least 0.5 percentage points triggers an alert. Search rose from 0.8405% to 2.6951% in the final week.

Codex helped implement and test the API. A next step would be to confirm whether the negative cost is a credit before including it in net spend.
