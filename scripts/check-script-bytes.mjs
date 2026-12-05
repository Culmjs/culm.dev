// Checks the script figures the site states (SCRIPT_BYTES in lib.mjs) against the built pages in dist/.
//   node scripts/check-script-bytes.mjs     after culm build
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { SCRIPT_BYTES } from './lib.mjs'

for (const [slug, stated] of Object.entries(SCRIPT_BYTES)) {
  const html = readFileSync(new URL('../dist' + (slug === '/' ? '' : slug) + '/index.html', import.meta.url), 'utf8')
  const bytes = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].reduce((n, m) => n + Buffer.byteLength(m[1]), 0)
  assert.equal(bytes, stated, `${slug}: the page says ${stated} bytes of inline script, the build has ${bytes}`)
  console.log(`${slug}: ${bytes} bytes of inline script, as stated`)
}
