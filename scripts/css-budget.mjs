// Prints each page's compiled size next to Culm's ceilings (16,000 bytes of CSS, 2,000 elements, depth 12).
//   node scripts/css-budget.mjs [page id]
import { openProject } from '@culmjs/tools'
import { compilePage } from '@culmjs/core'

const project = await openProject(process.cwd())
const { doc, data } = project.loaded
const rows = doc.pages
  .filter((p) => !process.argv[2] || p.id === process.argv[2])
  .map((p) => {
    const r = compilePage(doc, p.id, { registry: project.registry, data, mode: 'live' })
    return { page: p.id, css: r.stats?.styleBytes, html: r.stats?.bytes, elements: r.stats?.elements, depth: r.stats?.depth }
  })
  .sort((a, b) => b.css - a.css)
console.table(rows)
console.log('The build adds the @font-face rules on top of these CSS figures (about 170 bytes for Archivo).')
