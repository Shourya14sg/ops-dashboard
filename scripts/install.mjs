import { existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

// Keep both lockfiles independent and allow npm start from a fresh checkout.
for (const folder of ['backend', 'frontend']) {
  if (!existsSync(folder + '/node_modules/.package-lock.json')) {
    execFileSync(process.execPath, [process.env.npm_execpath, 'ci', '--no-audit', '--no-fund'], {
      cwd: folder, stdio: 'inherit',
    })
  }
}
