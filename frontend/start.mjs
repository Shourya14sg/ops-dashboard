import { createServer } from 'vite'
import { bootstrap } from '../backend/dist/main.js'

// Wait for the API before making the dashboard available.
const app = await bootstrap()
const server = await createServer()
try {
  await server.listen()
  server.printUrls()
} catch (error) {
  await server.close()
  await app.close()
  throw error
}

async function stop() {
  await server.close()
  await app.close()
}
process.once('SIGINT', stop)
process.once('SIGTERM', stop)
