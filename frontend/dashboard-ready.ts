import type { Plugin } from 'vite'
import { endpoints } from './src/config/paths.ts'

// Only the combined startup command owns both servers.
export function dashboardReady(): Plugin {
  return {
    name: 'dashboard-ready',
    apply: 'serve',
    configureServer(server) {
      server.httpServer?.once('listening', async () => {
        const origin = 'http://localhost:' + server.config.server.port
        try {
          const signal = AbortSignal.timeout(10000)
          const [page, api] = await Promise.all([
            fetch(origin, { signal }),
            fetch(origin + endpoints.dashboard, { signal }),
          ])
          if (!page.ok || !(await page.text()).includes('id="root"')) {
            throw new Error('React page is unavailable')
          }
          if (!api.ok || !(await api.json())?.summary) {
            throw new Error('Dashboard API is unavailable')
          }
          server.config.logger.info('React and NestJS are ready. Opening ' + origin)
          server.openBrowser()
        } catch (error) {
          server.config.logger.error('Startup check failed. Check the server logs and restart with npm start. ' + error)
        }
      })
    },
  }
}
