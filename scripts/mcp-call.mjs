// Drive `culm mcp` over stdio: node scripts/mcp-call.mjs calls.json [--full] [--max N]
// calls.json: [{ "tool": "write", "args": {...} }, ...]; "baseRevision": "$rev" is replaced by the latest revision.
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { readFileSync } from 'node:fs'
const file = process.argv[2]
const full = process.argv.includes('--full')
const mi = process.argv.indexOf('--max')
const max = mi > 0 ? Number(process.argv[mi + 1]) : 1500
const transport = new StdioClientTransport({ command: 'node_modules/.bin/culm', args: full ? ['mcp', '--full'] : ['mcp'] })
const client = new Client({ name: 'site-builder', version: '0.0.0' })
await client.connect(transport)
let rev = null
const text = (r) => (r.content || []).map((c) => c.text || '').join('\n')
const d = await client.callTool({ name: 'describe', arguments: {} })
try { rev = JSON.parse(text(d)).revision } catch {}
if (file === '--tools') { const t = await client.listTools(); for (const x of t.tools) console.log(x.name, '-', (x.description || '').slice(0, 300)); await client.close(); process.exit(0) }
const calls = JSON.parse(readFileSync(file, 'utf8'))
let failed = 0
for (const [i, c] of calls.entries()) {
  const args = JSON.parse(JSON.stringify(c.args || {}).replaceAll('"$rev"', String(rev)))
  const r = await client.callTool({ name: c.tool, arguments: args })
  const t = text(r)
  try { const j = JSON.parse(t); if (j.revision !== undefined && !r.isError) rev = j.revision } catch {}
  if (r.isError) failed++
  console.log(`#${i} ${c.tool}${c.label ? ' ' + c.label : ''} ${r.isError ? 'REFUSED' : 'ok'} rev=${rev}\n${t.slice(0, r.isError ? max * 3 : max)}\n`)
  if (r.isError && c.stop !== false) break
}
await client.close()
process.exit(failed ? 1 : 0)
