// The share picture of each page, assets/social/<page>.jpg (1200×630): the logo, the page's title and a part of one of the two posters. The pictures are committed.
// Run after a title changes, on a Mac (it uses `sips`), with the posters, which are not in this repository:
//   CULM_CHROME=<headless Chrome> node scripts/social.mjs <culm-launch-poster.png> <culm-contributor-poster.png>
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const [house, tower] = process.argv.slice(2).map((p) => pathToFileURL(p).href)
const chrome = process.env.CULM_CHROME
if (!house || !tower || !chrome) throw new Error('Give the two posters, and CULM_CHROME')

const HOUSE = { src: house, w: 2400 }, TOWER = { src: tower, w: 1817 }
// page: the title, its amber end, the poster, and where the 500×630 panel starts in it and how wide it is, in the poster's own pixels
const CARDS = {
  home: ['The modern JS framework', 'for the AI era.', HOUSE, 700, 1180, 930],
  start: ['Get started', 'with an agent.', TOWER, 880, 1195, 780],
  agents: ['Authoring', 'with an agent.', TOWER, 810, 1560, 510],
  webmcp: ['WebMCP', 'declared tools.', TOWER, 1330, 1620, 460],
  'generative-ui': ['Generative UI', 'and surfaces.', TOWER, 900, 700, 660],
  motion: ['Motion, GPU', 'and graphics.', TOWER, 965, 830, 400],
  reading: ['Markdown twins', 'and llms.txt.', TOWER, 1140, 60, 610],
  trust: ['Safe output', 'and trust.', HOUSE, 930, 1520, 500],
  compare: ['Benchmarks and the full', 'comparison.', HOUSE, 180, 1400, 720],
}

const page = (name, [title, end, art, x, y, w]) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url("${pathToFileURL(root + 'fonts/archivo/400-800.woff2').href}");font-weight:400 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#262626;color:#FFF9DF;font-family:Archivo}
main{position:absolute;inset:0 500px 0 0;padding:56px 40px 56px 64px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start}
img{width:236px;margin:-11px 0 0 -11px}
h1{font-size:84px;line-height:.98;font-weight:800;letter-spacing:-.035em}
h1 b{display:block;color:#FF9400;font-weight:800}
p{font:500 26px ui-monospace,Menlo,monospace}
i{position:absolute;right:0;top:0;width:500px;height:630px;border-left:6px solid #FF9400;background:url("${art.src}") ${(-x * 500) / w}px ${(-y * 500) / w}px/${(art.w * 500) / w}px auto}
</style><main><img src="${pathToFileURL(root + 'assets/culm-logo-reverse.svg').href}"><h1>${title} <b>${end}</b></h1><p>culm.dev${name === 'home' ? '' : '/' + name}</p></main><i></i>`

mkdirSync(root + 'assets/social', { recursive: true })
const dir = mkdtempSync(join(tmpdir(), 'culm-social-'))
for (const [name, card] of Object.entries(CARDS)) {
  const html = join(dir, name + '.html'), png = join(dir, name + '.png')
  writeFileSync(html, page(name, card))
  execFileSync(chrome, ['--allow-file-access-from-files', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=3000', '--screenshot=' + png, pathToFileURL(html).href], { stdio: 'ignore' })
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', png, '--out', `${root}assets/social/${name}.jpg`], { stdio: 'ignore' })
}
rmSync(dir, { recursive: true })
console.log(`Wrote ${Object.keys(CARDS).length} share pictures to assets/social`)
