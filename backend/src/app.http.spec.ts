import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Duplex } from 'node:stream';
import { AppModule } from './app.module';

let app: INestApplication;

beforeAll(async () => {
  const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
  app = module.createNestApplication();
  await app.init();
});

afterAll(async () => { await app.close(); });

// Exercise the HTTP parser and Nest router without binding a network port.
async function get(path: string) {
  const raw = await new Promise<string>((resolve, reject) => {
    let output = '';
    const socket = new Duplex({
      read() {},
      write(chunk, _encoding, done) {
        output += chunk;
        done();
      },
    });
    socket.once('finish', () => resolve(output)).once('error', reject);
    app.getHttpServer().emit('connection', socket);
    socket.push(`GET /api/${path} HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n`);
  });
  const [headers, body] = raw.split('\r\n\r\n');
  return { status: Number(headers.split(' ')[1]), body: JSON.parse(body) };
}

it('applies the same filters through the dashboard and individual routes', async () => {
  const query = '?service=SEARCH&from=2026-10-17&to=2026-10-30';
  const { status, body } = await get('dashboard' + query);
  expect(status).toBe(200);
  expect(body.summary.records).toBe(14);
  expect(body.services).toHaveLength(1);
  expect(body.trends).toHaveLength(14);
  expect(body.insights[0].service).toBe('search');
  for (const key of ['summary', 'services', 'trends', 'insights']) {
    const route = key === 'summary' ? 'dashboard/summary' : key;
    expect(await get(route + query)).toEqual({ status: 200, body: body[key] });
  }
});

it('exposes missing measurements and preserves empty results', async () => {
  const day = await get('services/search?from=2026-10-09&to=2026-10-09');
  expect(day.body.records[0].cost_usd).toBeNull();
  expect((await get('data-quality')).body.acceptedRows).toBe(239);
  expect((await get('dashboard?search=absent')).body).toMatchObject({
    services: [], trends: [], insights: [], summary: { records: 0, errorRatePct: null },
  });
});

it.each([
  ['dashboard?from=2026-02-30', 400],
  ['services?service=auth-api&service=search', 400],
  ['trends?unknown=true', 400],
  ['services/unknown', 404],
])('returns the expected HTTP status for %s', async (path, status) => {
  expect((await get(path)).status).toBe(status);
});
