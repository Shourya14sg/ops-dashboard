# Relay frontend

Relay is a React and TypeScript dashboard for reviewing service reliability, traffic and spending.

## Start the frontend only

Use Node.js 22.12 or newer and npm. From the `frontend/` directory, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). On subsequent runs, use `npm run dev` alone. Press **Ctrl+C** to stop Vite.

**The dashboard needs the [NestJS API](../backend/README.md) to display data.** Start it in a separate terminal. Vite forwards `/api` requests to `http://127.0.0.1:5001` by default. If the API runs on port 5000, use `PORT=5000 npm run dev` on macOS or Linux.

To start both apps together, run `npm start` from the [repository root](../README.md).

## Dashboard features

- Review total requests, error rate and cost for the selected period.
- Filter by service, search by name or narrow the date range.
- Switch between daily trends and inspect exact values for each day.
- Compare services by error rate and average daily P95 latency.
- Investigate rising error rates and review missing or excluded data.

## Build and test

Run `npm run build` in `frontend/` to type-check the UI and create a production build in `dist/`. Run `npm test` from the repository root to build both apps and test the dashboard against the backend.
