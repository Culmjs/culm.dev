// Writes the smaller copies of an example's picture, which the page and scripts/publish.mjs name.
//   node scripts/pictures.mjs           after adding assets/examples/<name>.webp (1200x750); needs cwebp
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { PICTURE_WIDTHS } from './lib.mjs'
import { FIRST } from './examples.mjs'

const dir = new URL('../assets/examples/', import.meta.url).pathname
for (const f of readdirSync(dir).filter((f) => /^[a-z0-9-]+\.webp$/.test(f) && !/-\d+\.webp$/.test(f)))
  // The six large examples are wider on the page.
  for (const w of [...PICTURE_WIDTHS, ...(FIRST.some(([n]) => f === n + '.webp') ? [960, 1200] : [])]) {
    const out = `${dir}${f.slice(0, -5)}-${w}.webp`
    if (process.argv[2] === '--all' || !existsSync(out)) execFileSync('cwebp', ['-quiet', '-q', w < 400 ? '62' : '68', '-m', '6', '-sharp_yuv', '-resize', String(w), '0', dir + f, '-o', out])
  }
