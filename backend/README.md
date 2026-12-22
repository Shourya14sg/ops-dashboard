# Ops Dashboard Backend

This NestJS 11 and TypeScript starter currently exposes one endpoint. `GET /` returns `Hello World!`.

## Run locally

With Node.js 20 or newer and npm installed, run these commands from the repository root.

```sh
cd backend
npm install
npm run start:dev
```

Open [localhost:3000](http://localhost:3000) to check the response. Set `PORT` to use a different port. Run `npm test` from `backend/` to run the starter test.

## Planned API

- Read [service usage data](../data/service-usage.json) and filter records by service.
- Remove exact duplicates and flag missing or inconsistent values without changing the raw file.
- Report total requests, error rate (total errors divided by total requests), and total cost in USD.
- Test data cleaning and metric calculations.
