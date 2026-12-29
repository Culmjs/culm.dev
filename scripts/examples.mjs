// The examples gallery (/examples) and its band on the home page, generated from scripts/examples.json: one entry and one picture per example.
import { readFileSync } from 'node:fs'
import { C, GH, T, LINE, PADX, px, pct, tx, col, row, box, grid, img, link, btn, h2, lead, section, frame, code, hrow, twoUp, half, picture, DOCS } from './lib.mjs'

export const EXAMPLES = JSON.parse(readFileSync(new URL('./examples.json', import.meta.url), 'utf8'))
const N = EXAMPLES.length
const REPO = 'https://github.com/Culmjs/examples'
const byName = (name) => EXAMPLES.find((e) => e.name === name) ?? (() => { throw new Error(`scripts/examples.json has no "${name}"`) })()
// A click goes to the live site; an example that is not hosted goes to its source.
const goes = (e) => ({ url: e.live ?? e.source })
const LEAD = 'Every picture opens a complete site or app in a new tab' + (EXAMPLES.every((e) => e.live) ? '. Use it, then read its source.' : ', or its source where it is not hosted.') + ' The brands, the people and the prices are invented.'
export const DESCRIPTION = `${N} complete sites and apps built with Culm, each with its source: shops, consoles, booking journeys, shaders, and scripts from Arabic to Thai.`
const RING = { outline: { color: C.amber, width: 3, offset: 2 } }
// What the copy on the web cannot do, for lack of its server; an example that is not hosted says what it needs.
const limitOf = (e) => (!e.limits ? '' : e.live ? `Hosted copy: ${e.limits[0].toLowerCase()}${e.limits.slice(1)}` : e.limits)
const altOf = (e) => `${e.title}, the first screen`

// ---------------------------------------------------------------- the wall: every example at once, in blocks 6 cells wide
// A block is its own grid, so the blocks stand side by side on a desktop and stack on a phone, with no hole at either width.
const SIDE = 6
// The first block stands beside the headline and is taller.
const rowsOf = (block) => (block ? 6 : 8)
let seed = 11
const rand = () => ((seed = (seed * 48271) % 2147483647) / 2147483647)
const shuffle = (list) => list.map((v) => [rand(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1])

/** How many 3 by 3 and 2 by 2 pictures make `n` pictures fill whole blocks: the count of large ones nearest to 4. */
const mix = (n) => {
  // One block beside the headline, then rows of two; an even count leaves one block alone in its row, so it comes last.
  for (const blocks of [1, 3, 5, 7, 2, 4, 6]) {
    const spare = SIDE * (rowsOf(0) + rowsOf(1) * (blocks - 1)) - n
    for (const a of [4, 5, 3, 6, 2]) {
      const b = (spare - 8 * a) / 3
      if (b >= 0 && b <= 4 * blocks && Number.isInteger(b)) return { blocks, a, b }
    }
  }
  throw new Error(`No wall holds ${n} pictures: change the block sizes in rowsOf()`)
}
/** Places the large pictures of one block at random without overlap; undefined when they do not fit. */
const place = (bigs, rows) => {
  const at = new Map()
  const taken = new Set()
  for (const [e, s] of bigs) {
    const spots = []
    for (let r = 0; r + s <= rows; r++) for (let c = 0; c + s <= SIDE; c++) {
      const cells = [...Array(s * s).keys()].map((i) => (r + Math.floor(i / s)) * SIDE + c + (i % s))
      if (!cells.some((x) => taken.has(x))) spots.push(cells)
    }
    if (!spots.length) return
    const cells = spots[Math.floor(rand() * spots.length)]
    cells.forEach((x) => taken.add(x))
    at.set(cells[0], [e, s])
  }
  return { at, taken }
}
/** The blocks of the wall: each a list of [example, span, column], in the order the grid's own flow puts them without a hole. */
export const wall = (list) => {
  const { blocks, a, b } = mix(list.length)
  const ranked = [...list].sort((x, y) => (y.wall ?? 0) - (x.wall ?? 0))
  const large = ranked.slice(0, a + b).map((e, i) => [e, i < a ? 3 : 2])
  const small = shuffle(ranked.slice(a + b))
  const share = Array.from({ length: blocks }, (_, k) => large.filter((_, i) => i % blocks === k))
  return share.map((bigs, k) => {
    let spot
    for (let i = 0; i < 500 && !spot; i++) spot = place(bigs, rowsOf(k))
    if (!spot) throw new Error('The wall has a block its large pictures do not fit in')
    const out = []
    for (let cell = 0; cell < SIDE * rowsOf(k); cell++) {
      if (spot.at.has(cell)) out.push([...spot.at.get(cell), cell % SIDE])
      else if (!spot.taken.has(cell)) out.push([small.shift(), 1, cell % SIDE])
    }
    return out
  })
}

// On a phone the cells are nearly square, so the smallest picture is still 44 px high under a finger.
const GROW = { 1: 1.5, 2: 1.22, 3: 1.1 }
const tile = ([e, span, c]) =>
  box(
    [img(picture(e.name, [240, 360, 640][span - 1]), altOf(e), { width: 'fill', height: 'fill', aspect: 1.6 }, { props: { fit: 'cover' }, phone: { aspect: 1.22 } })],
    { bg: C.inset, origin: c === 0 ? 'left' : c + span === SIDE ? 'right' : 'center', transition: { what: 'all', ms: 180, ease: 'out' } },
    { slot: { cols: span, rows: span }, props: { link: goes(e), tip: e.title }, hover: { scale: GROW[span], z: 5, shadow: 'strong' }, focus: { scale: GROW[span], z: 5, ...RING } },
  )
// Each block's pictures land in quick turn when the page loads.
const LAND = { trigger: 'load', steps: [{ target: 'children', from: { opacity: 0, scale: 0.7 }, to: { opacity: 1, scale: 1 }, durationMs: 320, staggerMs: 16, ease: 'ease-out' }] }
const block = (tiles) => grid(tiles.map(tile), SIDE, { width: 'fill', gap: 6 }, { tabletCols: SIDE, phoneCols: SIDE, motion: LAND, slot: { grow: 1, basis: pct(50) } })

const hero = () => {
  const [first, ...rest] = wall(EXAMPLES)
  const pairs = []
  for (let i = 0; i < rest.length; i += 2) pairs.push(rest.slice(i, i + 2))
  const stack = { phone: { direction: 'column' } }
  const alone = { ...stack, tablet: { direction: 'column' } }
  const title = col(
    [
      tx('h1', [{ text: String(N), style: { color: C.amber } }, { text: ' examples built with Culm' }], { size: 76, weight: 800, lineHeight: 0.9, letterSpacing: -0.045, balance: true, fluidSize: { min: 46, max: 76 } }),
      lead(LEAD, 460),
      hrow([btn('See the full list', '#all', true), btn('The code', REPO)], { gap: 12, wrap: true }),
    ],
    { gap: 24, justify: 'center', align: 'start', padding: [0, 24, 0, 0] },
    { slot: { grow: 1, basis: pct(50) }, tablet: { padding: [28, 0, 28, 0] } },
  )
  return section([row([title, block(first)], { gap: 6, width: 'fill', align: 'stretch' }, alone), ...pairs.map((p) => row(p.map(block), { gap: 6, width: 'fill' }, stack))], { gap: 6, padding: [56, PADX, 72, PADX] })
}

// ---------------------------------------------------------------- six to open first
const SHRINK = { trigger: 'enter-view', steps: [{ target: 'self', from: { scale: 1.16 }, to: { scale: 1 }, durationMs: 600, ease: 'ease-out' }] }
const plate = (e, width) =>
  box([img(picture(e.name, width), altOf(e), { width: 'fill', aspect: 1.6 }, { motion: SHRINK })], { width: 'fill', overflow: 'clip', border: LINE, transition: { what: 'colour', ms: 200, ease: 'out' } }, { props: { link: goes(e) }, hover: { border: { width: 1, color: C.amber } }, focus: RING })
const links = (e) =>
  hrow([link(e.live ? 'Live site  →' : 'Not hosted: run it from source', goes(e), { size: 15, color: C.amber, weight: 700 }), e.live ? link('Source', e.source, { size: 15, color: C.mute }) : null], { gap: 20, wrap: true })
const words = (e, say, big = false) => [tx('h3', e.title, big ? { size: 56, weight: 800, lineHeight: 0.95, letterSpacing: -0.04, fluidSize: { min: 34, max: 56 } } : { size: 34, weight: 800, lineHeight: 1, letterSpacing: -0.03 }), tx('p', say, T.fact), e.limits ? tx('p', limitOf(e), T.note) : null, links(e)]
export const FIRST = [
  ['nightline-rail', 'A sleeper train, from timetable to ticket. Run it from its source and your browser\'s agent can book too, through the tools the page declares.'],
  ['khaneh-yazd', 'A courtyard hotel in Persian, right to left, and in English, left to right, from one design.'],
  ['undertow-studio', 'Light and sound installations behind three shaders written for the site. They hold still if you ask for less motion.'],
  ['strata-supply', 'A homeware shop of 18 pages. The products are drawn, not photographed.'],
  ['larder-surface', 'A week of dinners and its shopping list, drawn as a surface: in the browser, or inside a chat.'],
  ['halyard-ops', 'A freight console with charts, tables, a command menu, and five pages to move through.'],
]
const features = () => {
  const [a, b, c, d, f, g] = FIRST.map(([n, say]) => [byName(n), say])
  const down = { phone: { direction: 'column', gap: 48 } }
  const card = ([e, say], share, top = 0) => col([plate(e, 640), ...words(e, say)], { gap: 16, ...(top ? { padding: [top, 0, 0, 0] } : {}) }, { slot: { grow: 1, basis: pct(share) }, ...(top ? { phone: { padding: 0 } } : {}) })
  const wide = ([e, say]) => col([plate(e), row([half([words(e, say, true)[0]]), half(words(e, say).slice(1), { gap: 14 })], { gap: 40, width: 'fill' }, { phone: { direction: 'column', gap: 14 } })], { gap: 24, width: 'fill' })
  return section([
    h2('Six to open first'),
    wide(a),
    row([card(b, 58), card(c, 38, 120)], { gap: 40, width: 'fill', align: 'start' }, down),
    wide(d),
    row([card(f, 38, 120), card(g, 58)], { gap: 40, width: 'fill', align: 'start' }, down),
  ], { gap: 72 })
}

// ---------------------------------------------------------------- the full list, with its filter
const KINDS = [['website', 'Websites'], ['agent', 'With tools for agents'], ['surface', 'Surfaces']]
const SHOWS = [['scripts', 'Arabic to Thai'], ['motion', 'Motion and shaders'], ['shops', 'Shops'], ['consoles', 'Consoles'], ['forms', 'Booking and forms'], ['islands', 'Islands'], ['charts', 'Charts'], ['reading', 'Long reading'], ['dark', 'Dark']]
const tagsOf = (e) => [e.kind, ...(e.tags ?? []), ...(e.dark ? ['dark'] : [])]
for (const e of EXAMPLES) for (const t of tagsOf(e)) if (![...KINDS, ...SHOWS].some(([k]) => k === t)) throw new Error(`${e.name}: no filter shows the tag "${t}"`)

const FIELDS = ['title', 'text', 'shows', 'limits', 'image', 'alt', 'open', 'live', 'source', 'offline', 'tags']
/** data/examples.json, the rows the list repeats. */
export const exampleRows = () => ({
  fields: Object.fromEntries(FIELDS.map((f) => [f, 'text'])),
  rows: EXAMPLES.map((e) => ({
    title: e.title, text: e.text, shows: e.shows.join(' · '), limits: limitOf(e), image: '/assets/' + picture(e.name, 640), alt: altOf(e),
    open: e.live ?? e.source, live: e.live ?? '', source: e.source, offline: e.live ? '' : 'Not hosted', tags: tagsOf(e).join(' '),
  })),
})

const chip = ([tag, label]) => ({
  kind: 'button',
  props: { label: `${label}  ${tag ? EXAMPLES.filter((e) => tagsOf(e).includes(tag)).length : N}`, ...(tag ? { tag } : {}) },
  on: [{ on: 'click', do: { filter: 'examples' } }],
  style: { base: { bg: C.bg, color: C.text, border: { width: 1, color: C.edge }, radius: 0, padding: [9, 14, 9, 14], size: 15, transition: { what: 'colour', ms: 150, ease: 'out' } }, hover: { border: { width: 1, color: C.amber } }, current: { bg: C.amber, color: C.bg, border: { width: 1, color: C.amber } } },
})
const some = (list) => list.filter(([t]) => EXAMPLES.some((e) => tagsOf(e).includes(t)))
const bar = (label, chips) => row([tx('p', label, { ...T.note, width: px(64) }), row(chips.map(chip), { gap: 8, wrap: true }, { slot: { grow: 1, basis: pct(80) }, phone: { direction: 'row' } })], { gap: 12, align: 'baseline', width: 'fill' }, { phone: { direction: 'column', gap: 8 } })

const from = (field) => ({ from: 'item', field })
const said = (field, base, x = {}) => tx('p', [{ text: field, bind: from(field) }], base, x)
const away = (field, label, style) => ({ text: label, bindHref: from(field), style })
// A load motion runs again when a hidden row is shown, so a card rises each time a filter brings it back.
const RISE = { trigger: 'load', steps: [{ target: 'self', from: { opacity: 0, yPx: 24, scale: 0.96 }, to: { opacity: 1, yPx: 0, scale: 1 }, durationMs: 320, ease: 'ease-out' }] }
const STRIP = 60
const UP = { x: px(0), y: px(-STRIP) }
/** Amber up to `at` percent of the height, clear above it. */
const strip = (at) => ({ angle: 0, stops: [{ color: C.amber, at: 0 }, { color: C.amber, at }, { color: C.amber, at, alpha: 0 }, { color: C.amber, at: 100, alpha: 0 }] })
const card = () =>
  col(
    [
      box(
        [
          box(
            [
              { kind: 'image', props: { src: '/assets/' + picture(EXAMPLES[0].name, 640), alt: '' }, bind: { src: from('image'), alt: from('alt') }, style: { base: { width: 'fill', aspect: 1.6 } } },
              // The link covers the picture. Its last STRIP px hang below the clipped edge; its lower end is painted and slides up with what the example shows.
              { kind: 'button', props: { label: 'What it shows', link: { url: REPO } }, bind: { label: from('shows'), link: from('open') }, style: { base: { position: 'absolute', inset: { top: px(0), right: px(0), bottom: px(-STRIP), left: px(0) }, gradient: strip(24), opacity: 0, color: C.bg, radius: 0, size: 14, weight: 700, lineHeight: 1.3, padding: [0, 14, 12, 14], align: 'end', justify: 'start', textAlign: 'start', transition: { what: 'all', ms: 280, ease: 'out' } }, tablet: { size: 12 }, phone: { size: 11, padding: [0, 8, 8, 8], gradient: strip(42) }, hover: { move: UP, opacity: 1 }, focus: { move: UP, opacity: 1, outline: { color: C.amber, width: 3, offset: 3 } } } },
            ],
            { position: 'relative', width: 'fill', transition: { what: 'transform', ms: 700, ease: 'out' } },
            { hover: { scale: 1.06 } },
          ),
        ],
        { overflow: 'clip', width: 'fill', bg: C.inset },
        { phone: { width: pct(42) }, focusWithin: { shadow: { x: 0, y: 0, blur: 0, spread: 3, color: C.amber } } },
      ),
      col(
        [
          { ...said('title', { size: 18, weight: 700, lineHeight: 1.2 }), props: { level: 'h3', runs: [{ text: 'Title', bind: from('title') }] } },
          said('text', T.note),
          // No pointer, no hover: the words under it stand in the card.
          { ...said('shows', T.small), hide: { desktop: true } },
          { ...said('limits', T.small), showIf: from('limits') },
          { ...hrow([tx('p', [away('live', 'Live site  →', { color: C.amber, weight: 700 })], { size: 15 }), tx('p', [away('source', 'Source', { color: C.mute })], { size: 15 })], { gap: 20 }), showIf: from('live') },
          { ...hrow([said('offline', { size: 15, color: C.mute }), tx('p', [away('source', 'Source', { color: C.amber, weight: 700 })], { size: 15 })], { gap: 20 }), showIf: from('offline') },
        ],
        { gap: 8, padding: [12, 0, 0, 0] },
        { phone: { padding: 0 }, slot: { grow: 1, basis: pct(50) } },
      ),
    ],
    { width: pct(25), padding: [0, 10, 36, 10] },
    { motion: RISE, tablet: { width: pct(33.33) }, phone: { width: pct(100), direction: 'row', align: 'start', gap: 14, padding: [0, 0, 24, 0] } },
  )
const all = () =>
  section(
    [
      h2(`All ${N}`),
      col([bar('Kind', [['', 'All'], ...some(KINDS)]), bar('Shows', some(SHOWS))], { gap: 14, width: 'fill' }),
      { id: 'examples', kind: 'list', props: { marker: 'none' }, repeat: { source: 'examples' }, style: { base: { direction: 'row', wrap: true, gap: 0, width: 'fill', margin: [0, -10, 0, -10] }, phone: { margin: 0 } }, children: [{ ...card(), bind: { tag: from('tags') } }] },
    ],
    { gap: 32 },
    { id: 'all' },
  )

const own = () =>
  twoUp(
    col([h2('Run one yourself'), lead('Each example is a folder of its own. Its README says what to run and what to look at.'), hrow([btn('The examples on GitHub', REPO, true), btn('Start your own', DOCS)], { gap: 12, wrap: true })], { padding: [72, PADX, 72, PADX], gap: 28, justify: 'center', align: 'start' }, { slot: { grow: 1, basis: pct(50) } }),
    half([code(`$ git clone ${REPO}\n$ cd examples/strata-supply\n$ npm install\n$ npm run dev`)], { padding: [72, PADX, 72, PADX], justify: 'center', bg: C.inset }),
  )

// ---------------------------------------------------------------- the band on the home page
const BAND = ['strata-supply', 'khaneh-yazd', 'ember-motion-studio', 'nightline-rail', 'halyard-ops', 'kala-textiles']
export const examplesBand = () =>
  col(
    [
      hrow([tx('p', `${N} examples, from a sleeper train to a radio telescope`, T.doorT), tx('p', 'Open them  →', T.key)], { gap: 14, justify: 'between', align: 'baseline', wrap: true, width: 'fill' }),
      grid(BAND.map((n) => img(picture(byName(n).name, 360), '', { width: 'fill', aspect: 1.6 })), 6, { gap: 6, width: 'fill' }, { tabletCols: 6, phoneCols: 3 }),
    ],
    { gap: 18, width: 'fill', padding: [28, PADX, 32, PADX], borderBottom: LINE, transition: { what: 'colour', ms: 150, ease: 'out' } },
    { props: { link: { page: '/examples' } }, hover: { bg: C.inset }, focus: RING },
  )

export const examples = () => frame([hero(), features(), all(), own()])
