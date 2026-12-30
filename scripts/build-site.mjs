// Writes site.json and pages/*.json for culmjs' own website.
//   node scripts/build-site.mjs      then: npx culm build
// The home and comparison pages are written in scripts/marketing.mjs, the feature pages in scripts/features.mjs,
// and the five data-flow diagrams in scripts/flows.mjs.
// The documentation lives in its own repository (Culmjs/docs), served at docs.culm.dev.
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs'
import { parse } from 'jsonc-parser'
import { C, GH, SANS, withIds, count, depth } from './lib.mjs'
import { header, footer, home, compare } from './marketing.mjs'
import { agents, webmcp, generativeUi, reading, motion, trust, start } from './features.mjs'
import { examples, exampleRows, EXAMPLES, DESCRIPTION as EXAMPLES_TEXT } from './examples.mjs'

const root = new URL('..', import.meta.url).pathname
const write = (rel, obj) => writeFileSync(root + rel, JSON.stringify(obj, null, 2) + '\n')

const pages = [
  { file: 'home.json', id: 'home', title: 'The modern JS framework for the AI era', slug: '/', root: home() },
  { file: 'agents.json', id: 'agents', title: 'Authoring with an agent', slug: '/agents', root: agents() },
  { file: 'webmcp.json', id: 'webmcp', title: 'WebMCP declared tools', slug: '/webmcp', root: webmcp() },
  { file: 'generative-ui.json', id: 'genui', title: 'Generative UI and surfaces', slug: '/generative-ui', root: generativeUi() },
  { file: 'reading.json', id: 'reading', title: 'Markdown twins and llms.txt', slug: '/reading', root: reading() },
  { file: 'motion.json', id: 'motion', title: 'Motion, GPU and graphics', slug: '/motion', root: motion() },
  { file: 'trust.json', id: 'trust', title: 'Safe output and trust', slug: '/trust', root: trust() },
  { file: 'compare.json', id: 'compare', title: 'Benchmarks and the full comparison', slug: '/compare', root: compare() },
  // last, so the node ids of the pages before it stay as they were
  { file: 'start.json', id: 'start', title: 'Get started with an agent', slug: '/start', root: start() },
  { file: 'examples.json', id: 'examples', title: `Examples: ${EXAMPLES.length} sites and apps to open`, slug: '/examples', root: examples() },
]

const ORIGIN = 'https://culm.dev'
// One line each, from the page's own lead. Nothing here that the page does not say.
const DESCRIPTION = {
  '/': 'Open-source JavaScript framework for websites an agent builds. Your agent edits one JSON document; Culm checks every change and compiles static HTML and CSS.',
  '/start': 'Paste one prompt into any coding agent: it creates a Culm site, connects Culm\'s MCP server, checks every page and builds static HTML and CSS.',
  '/agents': 'A Culm site is one versioned JSON document. Agents change it over MCP; Culm checks every write and compiles static HTML and CSS.',
  '/webmcp': 'Experimental: a Culm site declares which of its forms, live loads, clicks, links and island acts are tools for the browser\'s own agent.',
  '/generative-ui': 'A product\'s model streams surface operations one line at a time. Culm checks each line, applies or refuses it, and returns a patch.',
  '/reading': 'With one setting, Culm writes a Markdown twin beside every page, an llms.txt that lists them and an llms-full.txt that holds them, for readers that run no browser.',
  '/motion': 'Motion is a checked field on the node: entrances, scroll tracks, pins, split text and pointer effects. CSS-only effects ship no timeline script.',
  '/trust': 'Every byte of HTML through one writer and one escape, one Content Security Policy with script hashes, and the limits written down beside them.',
  '/compare': 'Culm measured against Astro and the alternatives: agent sessions, output tokens, cost, phone paint, JavaScript, reading and generated UI, with records.',
  '/examples': EXAMPLES_TEXT,
}
const ORG = { '@type': 'Organization', '@id': ORIGIN + '/#org', name: 'Culm', url: ORIGIN + '/', logo: ORIGIN + '/assets/apple-touch-icon.png', sameAs: [GH, 'https://www.npmjs.com/package/@culmjs/core'] }
const WEBSITE = { '@type': 'WebSite', '@id': ORIGIN + '/#website', name: 'Culm', url: ORIGIN + '/', publisher: { '@id': ORG['@id'] } }
const CODE = { '@type': 'SoftwareSourceCode', '@id': ORIGIN + '/#code', name: 'Culm', description: DESCRIPTION['/'], url: ORIGIN + '/', codeRepository: GH, programmingLanguage: ['TypeScript', 'JavaScript'], runtimePlatform: 'Node.js 22.18 or later', license: 'https://opensource.org/licenses/MIT', author: { '@id': ORG['@id'] } }
/** What a page says of itself: Culm writes the head tags, the share card and the structured data from it, and the sitemap from `url`. */
const about = (p) => {
  const at = ORIGIN + p.slug
  const graph = p.slug === '/' ? [ORG, WEBSITE, CODE] : [
    { '@type': 'WebPage', '@id': at, url: at, name: p.title + ' · Culm', description: DESCRIPTION[p.slug], isPartOf: { '@id': WEBSITE['@id'] }, about: { '@id': CODE['@id'] } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Culm', item: ORIGIN + '/' }, { '@type': 'ListItem', position: 2, name: p.title, item: at }] },
  ]
  return { description: DESCRIPTION[p.slug], image: p.slug === '/examples' ? 'examples-social.jpg' : `social/${p.slug.slice(1) || 'home'}.jpg`, jsonLd: { '@context': 'https://schema.org', '@graph': graph } }
}

// Core writes each <title> as `<page title> · Culm`, so no page title names Culm at its end.
// site.json: keep what `culm init` and setFonts wrote, replace the look, styles, chrome and page order
const site = parse(readFileSync(root + 'site.json', 'utf8'))
site.name = 'Culm'
site.url = ORIGIN
// On: Culm then never splits a word across lines (and writes less CSS). scripts/docs.mjs keeps long code out of running text instead.
site.centreMaxWidth = true
site.look = { id: 'culm', name: 'Culm', family: 'Minimal', brand: C.amber, ink: C.text, bg: C.bg, headingFont: SANS, bodyFont: SANS, corners: 0, dark: 'light', headingWeight: 800 }
const colour = { ink: C.text, canvas: C.bg, brand: C.amber, muted: C.mute, line: C.line }
site.styles.colors = site.styles.colors.map((c) => ({ ...c, value: colour[c.id] ?? c.value }))
site.styles.text = site.styles.text.map((t) => ({ ...t, decl: { ...t.decl, font: SANS } }))
// Archivo is the one web font; code uses the system mono stack, which costs no font file and no @font-face rule.
site.fonts = ['sys:sans', 'sys:mono', 'up:archivo']
site.header = withIds(header(1200), 'hd')
site.footer = withIds(footer(1200), 'ft')
site.pages = pages.map((p) => p.file)
write('site.json', site)

mkdirSync(root + 'data', { recursive: true })
write('data/examples.json', { $schema: '../culm.schema.json', ...exampleRows() })

mkdirSync(root + 'pages', { recursive: true })
for (const f of readdirSync(root + 'pages')) if (!site.pages.includes(f)) rmSync(root + 'pages/' + f)
pages.forEach((p, i) => {
  const tree = withIds(p.root, 'p' + i.toString(36) + 'n')
  write('pages/' + p.file, { $schema: '../culm.schema.json', id: p.id, title: p.title, slug: p.slug, ...about(p), on: true, inMenu: false, inFooter: false, icon: '', root: tree })
  const n = count(tree), d = depth(tree)
  if (n > 1800 || d > 11) console.warn(`  ${p.file}: ${n} nodes, depth ${d}`)
})
console.log(`Wrote site.json and ${pages.length} pages`)
