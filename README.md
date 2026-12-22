# Relay · Operations dashboard

Relay helps an operations lead decide which service to investigate first. It covers eight services from October 1–30, 2026. The React page and NestJS API use the supplied snapshot, with no database or credentials.

## Run locally

Install Node.js 22.12 or newer with npm. The first launch needs internet access to download dependencies.

Run one command from the repository root.

```sh
npm start
```

1. npm checks for missing dependencies and builds both projects.
2. NestJS starts on port 5001, followed by React on port 3000.
3. Vite checks the page and requests the dashboard API through its proxy. Once both checks pass, it opens [the dashboard](http://localhost:3000) in your browser.

Keep the terminal open and press **Ctrl+C** to stop both servers. If the browser stays closed, check the terminal for errors. You can also open the dashboard link manually.

Vite forwards `/api` to [NestJS](http://localhost:5001/api/dashboard) on port 5001. To use another API port on macOS or Linux, run `PORT=5000 npm start`.

Run `npm test` at the root to build both projects, run the backend and HTTP tests, and render the dashboard against the NestJS providers. For independent development, run `npm run start:dev` in `backend/` and `npm run dev` in `frontend/` after setup.

## How the apps fit together

The root [install script](scripts/install.mjs) checks each app for npm’s local installation record. When one is missing, it runs `npm ci` in that app. After changing a lockfile, run `npm ci` in the affected app to refresh existing dependencies.

Each app owns its own `src/types` and `src/config`. API changes should be checked against both sets of definitions and the HTTP and rendering tests.

| Area | Responsibility |
| --- | --- |
| [React dashboard](frontend/src/modules/dashboard) | The page composes UI components. The dashboard hook manages filters and the utility functions prepare chart points and query parameters. |
| [React requests](frontend/src/hooks/useApi.ts) | The request hook cancels stale requests and handles loading, retry and failure states. The [client](frontend/src/api/client.ts) fetches JSON. |
| [NestJS entry point](backend/src/app.service.ts) | AppService filters the snapshot once per dashboard request, then asks the feature services for summary, services, trends and alerts. |
| [NestJS modules](backend/src/modules) | Usage loads and cleans the data. Each feature owns its endpoint and calculation rules. [Common metrics](backend/src/common/metrics.ts) keep totals consistent. |

## Morning review

Start with the alert for **search**. Its error rate rose from 0.84% for October 17–23 to 2.70% for October 24–30. Select **Inspect search** to isolate that service. Use the trend tabs to compare traffic, cost and error rate. The daily values are also available as text.

- Requests count all accepted requests. Error rate divides total errors by total requests, so busy services carry proportionate weight.
- Cost sums available USD measurements. The snapshot total of $16,713.25 is partial. An em dash means no usable measurement.
- Average daily P95 is the mean of available service-day latency percentiles. It cannot recover the percentile of all requests.
- Alerts require two complete seven-day periods and an increase of at least 0.5 percentage points. Shorter ranges can show trends without an alert.

## Data and limitations

The API reads [a copy of the dataset](backend/data/service-usage.json) once at startup. It retains 239 of 241 records. It excludes one duplicate and a conflicting payments row without guessing which service it belongs to. The missing gateway day stays missing. Two missing latency values and one negative cost are omitted from their respective measurements. The data quality report covers the full snapshot. See the [API guide](backend/README.md) for routes and details.

Codex helped inspect data anomalies, implement the API and React interface, and test filters and calculations. This submission stops at a local, read-only dashboard. With more time, I would verify the negative search cost with the data owner so legitimate credits can be included in net spend.
