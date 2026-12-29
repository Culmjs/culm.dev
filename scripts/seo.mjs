// After `culm build`: the three things Culm has no setting for.
//   node scripts/seo.mjs      (run by npm run build)
// robots.txt, the icon a phone looks for at the site root, and the agent prompt in llms.txt.
// Descriptions, share cards, structured data, sitemap.xml and llms-full.txt are Culm's own, from what scripts/build-site.mjs writes.
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { GH } from './lib.mjs'
import { AGENT_PROMPT } from './features.mjs'

const ORIGIN = 'https://culm.dev'
const root = new URL('..', import.meta.url).pathname
const dist = root + 'dist/'

copyFileSync(root + 'assets/apple-touch-icon.png', dist + 'apple-touch-icon.png')

// Every crawler is welcome, agents and AI search included; they are named so a reader of this file sees it is meant.
const AGENTS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User']
writeFileSync(dist + 'robots.txt', `# Culm: everything here is public. Agents: start at ${ORIGIN}/llms.txt\nUser-agent: *\nAllow: /\n\n${AGENTS.map((a) => `User-agent: ${a}`).join('\n')}\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`)

const llms = readFileSync(dist + 'llms.txt', 'utf8')
const PAGES = '\n## Pages\n'
assert.equal(llms.split(PAGES).length, 2, 'llms.txt: Culm changed its layout; update scripts/seo.mjs')
const intro = [
  'Culm is open source under the MIT licence and needs Node.js 22.18 or later; the packages are a beta. A site is a folder: `site.json`, one JSON file per page in `pages/`, and `culm.json`. `culm mcp` serves the site to an agent over MCP with six tools: describe, write, find, measure, render and build.',
  '## Get started with an agent',
  'Paste this prompt into any coding agent that can run commands, with the last line replaced:',
  '```text\n' + AGENT_PROMPT + '\n```',
  '## Docs',
  `- [Documentation index](https://docs.culm.dev/llms.txt): every page of docs.culm.dev as Markdown\n- [The MCP server](https://docs.culm.dev/mcp-server/index.html.md): the tools, how to start it, every reply\n- [Every page of culm.dev in one file](${ORIGIN}/llms-full.txt)\n- [Source on GitHub](${GH})`,
]
writeFileSync(dist + 'llms.txt', llms.replace(PAGES, () => '\n' + intro.join('\n\n') + '\n' + PAGES))
console.log('Wrote robots.txt, apple-touch-icon.png and the agent prompt in llms.txt')
