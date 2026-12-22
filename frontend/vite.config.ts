import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import { dashboardReady } from './dashboard-ready.ts'
import { apiBase } from './src/config/paths.ts'
import { frontendPort, defaultApiPort } from './src/config/server.ts'

export default defineConfig({
  plugins: process.env.npm_lifecycle_event === 'dashboard' ? [dashboardReady()] : [],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    port: frontendPort,
    strictPort: true,
    proxy: { [apiBase]: 'http://127.0.0.1:' + (process.env.PORT || defaultApiPort) },
  },
})
