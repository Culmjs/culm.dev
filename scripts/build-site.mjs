// Writes site.json and pages/*.json for culmjs' own website.
//   node scripts/build-site.mjs      then: npx culm build
// The home and comparison pages are written in scripts/marketing.mjs, the feature pages in scripts/features.mjs,
// and the five data-flow diagrams in scripts/flows.mjs.
// The documentation lives in its own repository (Culmjs/docs), served at docs.culm.dev.
import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs'
import { parse } from 'jsonc-parser'
import { C, SANS, withIds, count, depth } from './lib.mjs'
import { header, footer, home, compare } from './marketing.mjs'
import { examples, exampleRows, EXAMPLES } from './examples.mjs'
import { agents, webmcp, generativeUi, reading, motion, trust } from './features.mjs'

const root = new URL('..', import.meta.url).pathname
const write = (rel, obj) => writeFileSync(root + rel, JSON.stringify(obj, null, 2) + '\n')

const pages = [
  { file: 'home.json', id: 'home', title: 'Culm · The modern JS framework for the AI era', slug: '/', root: home() },
  { file: 'agents.json', id: 'agents', title: 'Authoring with an agent · Culm', slug: '/agents', root: agents() },
  { file: 'webmcp.json', id: 'webmcp', title: 'WebMCP declared tools · Culm', slug: '/webmcp', root: webmcp() },
  { file: 'generative-ui.json', id: 'genui', title: 'Generative UI and surfaces · Culm', slug: '/generative-ui', root: generativeUi() },
  { file: 'reading.json', id: 'reading', title: 'Markdown twins and llms.txt · Culm', slug: '/reading', root: reading() },
  { file: 'motion.json', id: 'motion', title: 'Motion, GPU and graphics · Culm', slug: '/motion', root: motion() },
  { file: 'trust.json', id: 'trust', title: 'Safe output and trust · Culm', slug: '/trust', root: trust() },
  { file: 'compare.json', id: 'compare', title: 'Culm against the alternatives · Full comparison', slug: '/compare', root: compare() },
  { file: 'examples.json', id: 'examples', title: `Examples: ${EXAMPLES.length} sites and apps to open`, slug: '/examples', root: examples() },
]

// site.json: keep what `culm init` and setFonts wrote, replace the look, styles, chrome and page order
const site = parse(readFileSync(root + 'site.json', 'utf8'))
site.name = 'Culm'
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
  write('pages/' + p.file, { $schema: '../culm.schema.json', id: p.id, title: p.title, slug: p.slug, on: true, inMenu: false, inFooter: false, icon: '', root: tree })
  const n = count(tree), d = depth(tree)
  if (n > 1800 || d > 11) console.warn(`  ${p.file}: ${n} nodes, depth ${d}`)
})
console.log(`Wrote site.json and ${pages.length} pages`)
