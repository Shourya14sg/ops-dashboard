import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createRequire } from 'node:module'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { build } from 'vite'
import { AppModule } from '../../backend/dist/app.module.js'
import { AppService } from '../../backend/dist/app.service.js'

const backend = createRequire(new URL('../../backend/package.json', import.meta.url))
const { NestFactory } = backend('@nestjs/core')

// Render the same React component against actual Nest providers, without a web server.
test('dashboard renders filtered API results, alerts and partial data', async t => {
  await build({
    logLevel: 'error',
    build: { ssr: 'src/App.tsx', outDir: 'node_modules/.dashboard-test', emptyOutDir: true },
  })
  const { Overview } = await import('../node_modules/.dashboard-test/App.js')
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false })
  t.after(() => app.close())
  function render(filters) {
    const data = app.get(AppService).getDashboard(filters)
    const html = renderToStaticMarkup(createElement(Overview, { data, onSelect() {} }))
    assert.doesNotMatch(html, /NaN|Infinity|undefined/)
    assert.equal(html.match(/<tr>/g).length, data.services.length + 1)
    return html
  }

  const all = render({})
  assert.match(all, /search error rate is rising/)
  assert.match(all, /16,713.25/)
  assert.match(render({ service: 'search' }), /30 reporting days/)
  assert.match(render({ search: 'api' }), /2 services/)
  assert.match(render({ service: 'web-gateway' }), /29 reporting days/)
  assert.match(render({ service: 'search', from: '2026-10-09', to: '2026-10-09' }), /Partial/)
})
