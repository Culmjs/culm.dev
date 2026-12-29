// Runs after `culm build`: what Culm has no field for. The examples' pictures load late and in a fitting size, links to live examples
// open in a new tab, and /examples gets its description, canonical address and social card.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { EXAMPLES, DESCRIPTION } from './examples.mjs'

const dist = new URL('../dist/', import.meta.url)
const edit = (file, fn) => writeFileSync(new URL(file, dist), fn(readFileSync(new URL(file, dist), 'utf8')))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const lazy = (html) => html.replace(/<img (?=[^>]*src="\/assets\/examples\/)/g, '<img loading="lazy" ')

edit('index.html', lazy)
edit('examples/index.html', (html) => {
  assert(!html.includes('rel="canonical"'), 'dist is already published: run culm build first')
  const url = 'https://culm.dev/examples'
  const title = `${EXAMPLES.length} examples built with Culm`
  const meta = (key, content, attr = 'property') => `<meta ${attr}="${key}" content="${esc(content)}">`
  const head = [
    meta('description', DESCRIPTION, 'name'),
    `<link rel="canonical" href="${url}">`,
    ...Object.entries({ type: 'website', url, title, description: DESCRIPTION, image: 'https://culm.dev/assets/examples-social.jpg', 'image:width': '1200', 'image:height': '630', 'image:alt': 'A wall of small pictures, one for each example' }).map(([k, v]) => meta('og:' + k, v)),
    meta('twitter:card', 'summary_large_image', 'name'),
  ].join('')
  // The wall loads at once; the pictures after it wait until they are near the window, in the size their place needs.
  const sized = (part, list) =>
    lazy(part)
      // A phone is told less than the true width, so it takes the 640 px copy at any density.
      .replace(/src="(\/assets\/examples\/[a-z0-9-]+)-640\.webp"/g, list ? 'src="$1-640.webp" srcset="$1-360.webp 360w, $1-640.webp 640w" sizes="(max-width: 600px) 40vw, (max-width: 900px) 31vw, 262px"' : 'src="$1-640.webp" srcset="$1-640.webp 640w, $1-960.webp 960w" sizes="(max-width: 600px) 210px, 640px"')
      .replace(/src="(\/assets\/examples\/[a-z0-9-]+)(?<!-\d+)\.webp"/g, 'src="$1-1200.webp" srcset="$1-640.webp 640w, $1-1200.webp 1200w" sizes="(max-width: 600px) 210px, 1100px"')
  const wallEnd = html.indexOf('</section>', html.indexOf('<main'))
  const listAt = html.indexOf('id="w-examples"')
  assert(wallEnd > 0 && listAt > wallEnd, 'the page has no wall or no list')
  const live = new Set(EXAMPLES.filter((e) => e.live).map((e) => esc(e.live)))
  const out = (html.slice(0, wallEnd) + sized(html.slice(wallEnd, listAt), false) + sized(html.slice(listAt), true)).replace(/<a ([^>]*)href="([^"]+)"/g, (all, rest, to) => (live.has(to) ? `<a ${rest}href="${to}" target="_blank" rel="noopener"` : all))
  // The pictures of the list grow under the pointer; Culm's focus-within layer only paints, so the same for the keyboard is added here, and neither under reduced motion.
  const grow = /(\.\w+):where\(:hover\)(\{transform:scale\(1\.06\)\})/g
  assert.equal(out.match(grow)?.length, 1, "the list's hover rule was not found")
  assert(live.size === 0 || out.includes('target="_blank"'), 'no link to a live example was found')
  return out.replace(grow, '@media (prefers-reduced-motion:no-preference){$1:where(:hover,:has(:focus-visible))$2}').replace('</head>', () => head + '</head>')
})
console.log('Published /examples: lazy pictures, new-tab links, social card')
