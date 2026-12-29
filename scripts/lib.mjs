// Small helpers for writing Culm nodes as data.
export const C = {
  bg: '#262626',
  inset: '#1D1D1C',
  line: '#3F3E39',
  text: '#FFF9DF',
  doc: '#E9E3CB',
  mute: '#ADA897',
  amber: '#FF9400',
  base: '#65635A',
  chip: '#33322E',
  edge: '#77746A',
}
export const px = (n) => ({ n, unit: 'px' })
export const pct = (n) => ({ n, unit: '%' })
export const SANS = 'up:archivo'
export const MONO = 'sys:mono'
export const GH = 'https://github.com/Culmjs/core'
// Side padding is a share of the page width, so one rule serves desktop and phone alike.
export const PADX = pct(4)
export const PADX_PHONE = pct(4)

const styleOf = (base, x) => {
  const s = {}
  if (base && Object.keys(base).length) s.base = base
  for (const k of ['phone', 'tablet', 'hover', 'focus', 'focusWithin', 'when']) if (x[k]) s[k] = x[k]
  return Object.keys(s).length ? s : undefined
}
export const node = (kind, base, x = {}, children) => {
  const n = { kind }
  for (const k of ['id', 'name', 'slot', 'props', 'state', 'on', 'hide', 'placement', 'motion']) if (x[k] !== undefined) n[k] = x[k]
  const s = styleOf(base, x)
  if (s) n.style = s
  if (children) n.children = children.filter(Boolean)
  return n
}
export const runsOf = (c) => (typeof c === 'string' ? [{ text: c }] : c)
// Text inherits the page's font and cream colour, so those are dropped here: fewer distinct rules, less CSS per page.
const lean = (base, x) => {
  const b = { ...base }
  if (b.font === SANS) delete b.font
  if (b.color === C.text && !x.keepColor) delete b.color
  return b
}
export const tx = (level, content, base = {}, x = {}) => node('text', lean(base, x), { ...x, props: { level, runs: runsOf(content), ...(x.props || {}) } })
export const col = (children, base = {}, x = {}) => node('column', base, x, children)
export const row = (children, base = {}, x = {}) => node('row', base, x, children)
export const box = (children, base = {}, x = {}) => node('box', base, x, children)
export const grid = (children, cols, base = {}, x = {}) => node('grid', base, { ...x, props: { cols, tabletCols: x.tabletCols ?? cols, phoneCols: x.phoneCols ?? 1, ...(x.props || {}) } }, children)
export const img = (assetId, alt, base = {}, x = {}) => node('image', base, { ...x, props: { assetId, alt, ...(x.props || {}) } })
export const link = (label, to, base = {}, x = {}) => {
  const { color = C.text, weight, ...rest } = base
  return tx('p', [{ text: label, link: toLink(to), style: { color, ...(weight ? { weight } : {}), ...(x.plain ? { underline: false } : {}) } }], rest, x)
}
export const toLink = (to) => (typeof to !== 'string' ? to : /^(https?:|#)/.test(to) ? { url: to } : to.startsWith('mailto:') ? { email: to.slice(7) } : { page: to })
export const btn = (label, to, primary = false, x = {}) =>
  node(
    'button',
    primary
      ? { bg: C.amber, color: C.bg, radius: 0, padding: [14, 22, 14, 22], weight: 700, size: 16 }
      : { bg: C.bg, color: C.text, radius: 0, padding: [13, 22, 13, 22], weight: 600, size: 16, border: { width: 1, color: C.edge } },
    // The hover layer answers the pointer: the amber button turns cream, the outlined one takes an amber edge.
    { ...x, hover: primary ? { bg: C.text } : { border: { width: 1, color: C.amber } }, props: { label, link: toLink(to), ...(x.props || {}) } },
  )
export const h1 = (t, max = 64, min = 40, x = {}) =>
  tx('h1', t, { size: max, weight: 800, lineHeight: 0.98, letterSpacing: -0.035, balance: true, fluidSize: { min, max } }, x)
export const h2 = (t, x = {}) =>
  tx('h2', t, { size: 50, weight: 800, lineHeight: 1.02, letterSpacing: -0.03, balance: true, fluidSize: { min: 32, max: 50 } }, x)
// With centreMaxWidth on, a block with a max width centres unless its slot says where it sits.
export const lead = (t, maxW = 560, x = {}) => tx('p', t, { size: 18, lineHeight: 1.5, color: C.mute, maxWidth: px(maxW) }, { ...x, slot: { align: 'start', ...(x.slot || {}) } })
export const mono = (t, base = {}, x = {}) => tx('p', t, { font: MONO, size: 13, color: C.mute, ...base }, x)

/** A full-width band inside the page frame, closed by a hairline. */
export const section = (children, base = {}, x = {}) =>
  col(children, { width: 'fill', padding: [72, PADX, 72, PADX], borderBottom: { width: 1, color: C.line }, gap: 40, ...base }, { ...x, props: { as: 'section', ...(x.props || {}) } })

/** The page: charcoal ground with a framed column of the given width. */
// 1200 wide, so on a 1280 window no section paints to the window's edge (Culm's bleed-gutter check).
export const frame = (children, max = 1200) =>
  col([col(children, { width: 'fill', maxWidth: px(max), borderLeft: { width: 1, color: C.line }, borderRight: { width: 1, color: C.line } }, { slot: { align: 'center' } })], { width: 'fill', bg: C.bg, color: C.text, align: 'center' })

/** A code block: mono text in an inset box that scrolls sideways. */
export const code = (text, x = {}) => {
  const lines = text.replace(/\n+$/, '').split('\n')
  const runs = []
  lines.forEach((ln, i) => {
    if (i) runs.push({ br: true })
    const lead = ln.match(/^ */)[0].length
    const body = ' '.repeat(lead) + ln.slice(lead)
    if (body) runs.push(...(x.paint ? x.paint(body) : [{ text: body }]))
  })
  const chunks = []
  for (let i = 0; i < runs.length; i += 48) chunks.push(runs.slice(i, i + 48))
  return box(
    chunks.map((r) => tx('code', r[0]?.br ? r.slice(1) : r, { font: MONO, size: x.size ?? 13.5, lineHeight: 1.7, nowrap: true, margin: [0, 0, 0, 0] })),
    { bg: C.inset, border: { width: 1, color: C.line }, padding: [18, 20, 18, 20], overflow: 'scroll-x', width: 'fill', ...(x.base || {}) },
  )
}

/**
 * A table that passes Culm's layout checks at every width: rows of cells side by side on desktop and tablet,
 * and on a phone each row stacks, with the column's heading shown above every cell.
 * `head` is a list of strings; a row is a list of cells; a cell is a list of nodes. `widths` are shares that sum to 100.
 * `stack: true` stacks at every width, for a table whose longest words cannot share one line.
 */
export const rtable = (head, rows, o = {}) => {
  const n = head.length
  const widths = o.widths ?? head.map(() => Math.round(100 / n))
  const layer = { direction: 'column', gap: 10 }
  const rowBase = { gap: 16, padding: o.pad ?? [12, 14, 12, 14], width: 'fill', align: 'start', ...(o.stack ? layer : {}) }
  const label = (i) => tx('p', head[i], { size: 12, weight: 700, color: C.mute }, o.stack ? {} : { hide: { desktop: true, tablet: true } })
  const cell = (kids, i, withLabel) => col([withLabel && head[i] ? label(i) : null, ...kids], { gap: 6 }, { slot: { basis: pct(widths[i]) } })
  const out = []
  if (!o.stack) out.push(row(head.map((h, i) => cell([tx('p', h || ' ', { size: 13, weight: 600, color: C.mute })], i, false)), { ...rowBase, bg: o.headBg ?? C.inset }, { hide: { phone: true } }))
  for (const r of rows)
    out.push(
      r.length === 1
        ? row([col(r[0], { gap: 6 }, { slot: { grow: 1 } })], { ...rowBase, borderTop: { width: 1, color: C.line } })
        : row(r.map((kids, i) => cell(kids, i, true)), { ...rowBase, borderTop: { width: 1, color: C.line } }, o.stack ? {} : { phone: layer }),
    )
  return col(out, { width: 'fill', ...(o.frame === false ? {} : { border: { width: 1, color: C.line } }) })
}

/** Give every node without an id a stable one, unique across the site. */
export const withIds = (root, prefix) => {
  let i = 0
  const walk = (n) => {
    if (!n.id) n.id = prefix + (i++).toString(36)
    for (const c of n.children || []) walk(c)
  }
  walk(root)
  return root
}
export const count = (n) => 1 + (n.children || []).reduce((a, c) => a + count(c), 0)
export const depth = (n) => 1 + Math.max(0, ...(n.children || []).map(depth))

// ---------------------------------------------------------------- the shared vocabulary of every page
// One object per text style: nodes that share a style share a class, which keeps a page small.
export const T = {
  small: { size: 13, color: C.mute },
  note: { size: 15, lineHeight: 1.5, color: C.mute },
  body: { size: 15, lineHeight: 1.5 },
  strong: { size: 17, weight: 700 },
  key: { size: 15, weight: 700, color: C.amber },
  val: { size: 15, weight: 700, nowrap: true },
  valMute: { size: 15, color: C.mute, nowrap: true },
  mult: { size: 26, weight: 800, letterSpacing: -0.02, color: C.amber, nowrap: true },
  codeText: { font: MONO, size: 13.5, lineHeight: 1.7, nowrap: true, margin: [0, 0, 0, 0] },
  kicker: { font: MONO, size: 13, color: C.amber, letterSpacing: 0.04 },
  tile: { size: 24, weight: 800, lineHeight: 1.1, letterSpacing: -0.02 },
  stepT: { size: 18, weight: 700, lineHeight: 1.25 },
  stepCode: { font: MONO, size: 13, color: C.amber },
  stepTag: { font: MONO, size: 12, color: C.mute },
  stepTagOn: { font: MONO, size: 12, color: C.bg },
  stepTOn: { size: 18, weight: 700, lineHeight: 1.25, color: C.bg },
  stepNoteOn: { size: 15, lineHeight: 1.5, color: C.bg },
  stat: { size: 72, weight: 800, letterSpacing: -0.045, lineHeight: 0.9, color: C.amber, nowrap: true, fluidSize: { min: 40, max: 72 } },
  statMute: { size: 72, weight: 800, letterSpacing: -0.045, lineHeight: 0.9, color: C.mute, nowrap: true, fluidSize: { min: 40, max: 72 } },
  big: { size: 32, weight: 600, lineHeight: 1.2 },
  specT: { size: 17, weight: 700, lineHeight: 1.3 },
  badge: { font: MONO, size: 12, color: C.amber, border: { width: 1, color: C.amber }, padding: [2, 8, 2, 8], nowrap: true },
  doorT: { size: 22, weight: 800, letterSpacing: -0.02, lineHeight: 1.15 },
  doorFig: { size: 32, weight: 800, letterSpacing: -0.03, color: C.amber, nowrap: true },
  factBig: { size: 40, weight: 800, letterSpacing: -0.03, lineHeight: 1, color: C.amber, nowrap: true },
  factLabel: { size: 15, lineHeight: 1.45, color: C.mute, maxWidth: px(230) },
  head: { size: 64, weight: 800, letterSpacing: -0.045, lineHeight: 0.95, color: C.amber, nowrap: true, fluidSize: { min: 44, max: 64 } },
  railNum: { font: MONO, size: 13, weight: 700, color: C.amber },
  railNumOn: { font: MONO, size: 13, weight: 700, color: C.bg },
  packet: { font: MONO, size: 13, lineHeight: 1.6, color: C.amber, nowrap: true, margin: [0, 0, 0, 0] },
  barName: { size: 13, weight: 700, width: px(84) },
  barNameMute: { size: 13, color: C.mute, width: px(84) },
  fact: { size: 19, lineHeight: 1.55, color: C.mute },
}
export const DOCS = process.env.CULM_DOCS_URL ?? 'https://docs.culm.dev'
export const REC = GH + '/blob/main/docs/'
export const LINE = { width: 1, color: C.line }
export const PAD = [72, PADX, 72, PADX]
export const ROWPAD = [16, PADX, 16, PADX]
export const NOLEFT = { borderLeft: { width: 0, color: C.line } }

/** Two equal cells side by side that stack on a phone. */
export const twoUp = (a, b, base = {}) => row([a, b], { width: 'fill', align: 'stretch', ...base }, { phone: { direction: 'column' } })
export const half = (children, base = {}, x = {}) => col(children, base, { ...x, slot: { grow: 1, basis: pct(50) } })
export const padded = (children, base = {}, x = {}) => half(children, { padding: PAD, gap: 28, justify: 'center', align: 'start', ...base }, x)
export const headPair = (title, text) => twoUp(half([h2(title)]), half([lead(text)]), { gap: 40 })
export const paneLabel = (t) => tx('p', t, { ...T.small, padding: ROWPAD, borderBottom: LINE, width: 'fill' })
// Culm stacks a row on a phone unless its phone layer says otherwise; these stay side by side.
export const hrow = (children, base = {}, x = {}) => row(children, base, { ...x, phone: { direction: 'row', ...(x.phone || {}) } })
export const kicker = (t) => tx('p', t, T.kicker)
/**
 * The site's list: one item per row, an amber tick, the term as the item's title, what it means under it in the muted colour,
 * and optional class words as small outlined badges at the end. Hairlines between items; the row lights on hover.
 * `specs` rises item by item as it enters view.
 */
export const spec = (name, what, tags = []) =>
  row(
    [
      box([], { width: px(14), height: px(2), bg: C.amber, margin: [11, 0, 0, 0] }),
      col([tx('p', name, T.specT), tx('p', what, T.note)], { gap: 4 }, { slot: { grow: 1, basis: pct(70) } }),
      tags.length ? hrow(tags.map((t) => tx('p', t, T.badge)), { gap: 6, wrap: true }) : null,
    ],
    { gap: 16, padding: [14, 12, 14, 12], borderTop: LINE, width: 'fill', align: 'start', transition: { what: 'colour', ms: 150, ease: 'out' } },
    { hover: { bg: C.inset }, phone: { direction: 'row', wrap: true } },
  )
const SPEC_IN = { trigger: 'enter-view', steps: [{ target: 'children', from: { opacity: 0, yPx: 12 }, to: { opacity: 1, yPx: 0 }, durationMs: 250, staggerMs: 30, ease: 'ease-out' }] }
// `still` leaves the rise out: /motion keeps to native CSS motion, so it ships no motion host.
export const specs = (rows, still = false) => col(rows.map(([a, b, t]) => spec(a, b, t)), { width: 'fill', borderBottom: LINE }, still ? {} : { motion: SPEC_IN })

/** A bar on a dark track; widths round to whole percents so equal shares reuse one class. */
export const track = (share, strong, h, motion, id) => box([box([], { width: pct(Math.max(2, Math.round(share / 4) * 4)), height: px(h), bg: strong ? C.amber : C.base }, { ...(motion ? { motion } : {}), ...(id ? { id } : {}) })], { bg: C.inset, height: px(h), overflow: 'clip' }, { slot: { grow: 1 } })
// A bar slides in from the left of its clipped track when it enters view, each row a little after the one above.
// The track clips it, so nothing moves outside its box and nothing shifts. With JavaScript off or reduced motion the bar simply stands.
export const grow = (i) => ({ trigger: 'enter-view', steps: [{ target: 'self', from: { xPercent: -100 }, to: { xPercent: 0 }, durationMs: 400, delayMs: i * 40, ease: 'ease-out' }] })
/**
 * A small multiple: one measure, two or three bars on one scale. `rows` is [[name, value, number, strong?]].
 * The first row is Culm. `note` is the line under it (date, conditions).
 */
export const barRows = (rows, animate = false, idOf) => {
  const motionOf = typeof animate === 'function' ? animate : animate ? grow : null
  const max = Math.max(...rows.map((r) => r[2])) || 1
  return rows.map(([name, value, n, strong], i) => hrow([tx('p', name, strong ? T.barName : T.barNameMute), track((n / max) * 100, strong, 14, motionOf ? motionOf(i) : undefined, idOf ? idOf(i) : undefined), tx('p', value, strong ? T.val : T.valMute)], { gap: 12, width: 'fill', align: 'center' }))
}
export const bars = (title, note, rows, animate = false) =>
  col([title ? tx('p', title, T.strong) : null, ...barRows(rows, animate), note ? tx('p', note, T.small) : null], { gap: 8, width: 'fill' })
/** Small multiples side by side: two per row on desktop, one on a phone. */
export const multiples = (cells, cols = 2) => grid(cells, cols, { width: 'fill', gap: 36 }, { tabletCols: cols, phoneCols: 1 })

/** The display heading of a page: the biggest type on the site. */
export const display = (t, x = {}) =>
  tx('h1', t, { size: 168, weight: 800, lineHeight: 0.9, letterSpacing: -0.05, balance: true, fluidSize: { min: 50, max: 168 } }, x)
export const h2big = (t, { balance = true, ...x } = {}) =>
  tx('h2', t, { size: 112, weight: 800, lineHeight: 0.92, letterSpacing: -0.045, ...(balance ? { balance } : {}), fluidSize: { min: 44, max: 112 } }, x)

/** Who acts in a flow, as a small chip: the agent amber, Culm cream, a person outlined, the browser grey, the product dark. */
const CHIP = { font: MONO, size: 12, weight: 700, padding: [3, 8, 3, 8], nowrap: true }
export const TONE = {
  agent: { ...CHIP, bg: C.amber, color: C.bg },
  culm: { ...CHIP, bg: C.text, color: C.bg },
  person: { ...CHIP, color: C.text, border: { width: 1, color: C.text } },
  browser: { ...CHIP, bg: C.base, color: C.text },
  product: { ...CHIP, bg: C.chip, color: C.text, border: { width: 1, color: C.edge } },
}
export const chip = (label, tone) => tx('p', label, TONE[tone], { keepColor: true })
// The steps rise in order when the flow enters view: one motion on the spine, staggered over its children (Culm's motion host).
const STEP_MOTION = { trigger: 'enter-view', steps: [{ target: 'children', from: { opacity: 0, yPx: 20 }, to: { opacity: 1, yPx: 0 }, durationMs: 300, staggerMs: 40, ease: 'ease-out' }] }

/**
 * A data flow as one numbered spine, read top to bottom, with what travels at each step.
 * `lanes` is [[name, sub, tone], ...] (the legend and each step's chip); a step is [lane, title, note?, payload?, kind?].
 * The payload is the data that moves at that step (a declaration, a call, a JSON line, a result), set in mono.
 * kind 'out' marks the end of the flow.
 */
export const flow = (lanes, steps) => {
  const legend = row(
    lanes.map(([name, sub, tone]) => hrow([chip(name, tone), tx('p', sub, T.small)], { gap: 8, align: 'center' })),
    { gap: 24, wrap: true, width: 'fill', align: 'center' },
    { phone: { direction: 'column', align: 'start', gap: 10 } },
  )
  const step = ([lane, title, note, payload, kind], i) => {
    const last = i === steps.length - 1
    const end = kind === 'out'
    const rail = col(
      [
        col([tx('p', String(i + 1).padStart(2, '0'), end ? T.railNumOn : T.railNum)], end ? { ...RAILNODE, bg: C.amber, border: { width: 2, color: C.amber } } : RAILNODE),
        last ? null : box([], { width: px(2), bg: C.line }, { slot: { grow: 1 } }),
      ],
      { align: 'center', width: px(40) },
    )
    const text = col([chip(lanes[lane][0], lanes[lane][2]), tx('p', title, T.stepT), note ? tx('p', note, T.note) : null], { gap: 8, align: 'start' }, { slot: { grow: 1, basis: pct(48) } })
    const packet = payload
      ? box([tx('code', payload, T.packet)], { bg: C.inset, border: end ? { width: 1, color: C.amber } : LINE, padding: [12, 14, 12, 14], overflow: 'scroll-x', width: 'fill' }, { slot: { grow: 1, basis: pct(52) } })
      : null
    return hrow(
      [rail, row([text, packet], { gap: 24, align: 'start', width: 'fill', padding: [6, 0, last ? 0 : 32, 0] }, { slot: { grow: 1 }, tablet: { direction: 'column', gap: 14 } })],
      { gap: 20, align: 'stretch', width: 'fill' },
    )
  }
  return col([legend, col(steps.map(step), { width: 'fill' }, { motion: STEP_MOTION })], { gap: 32, width: 'fill' })
}
const RAILNODE = { width: px(40), height: px(40), border: { width: 2, color: C.edge }, bg: C.bg, align: 'center', justify: 'center' }

/** The one sentence every page with an agent-led flow carries. */
export const modelNote = () =>
  tx('p', 'Culm calls no model. The product, or the person\'s agent host, calls it. "An agent such as Claude Opus" names a role in these diagrams: the flows are exercised by tests with scripted callers, and nothing here was measured with Claude Opus.', { ...T.note, maxWidth: px(760) }, { slot: { align: 'start' } })

// Inline script bytes of the built pages that state them, read from dist/ after a build. scripts/check-script-bytes.mjs fails when they drift.
export const SCRIPT_BYTES = { '/': 12363, '/motion': 0 }

// ---------------------------------------------------------------- tabs: a declared state, buttons that set it, panels shown by it
const tabButton = (state, value, label) => ({
  kind: 'button',
  props: { label, tabs: 'tab' },
  on: [{ on: 'click', do: { set: state, to: value } }],
  style: { base: { bg: C.inset, color: C.mute, radius: 0, padding: 16 }, when: [{ state, is: value, decl: { bg: C.bg, color: C.text } }] },
})
export const tabList = (state, tabs) => hrow(tabs.map(([v, l]) => tabButton(state, v, l)), { width: 'fill', bg: C.inset, wrap: true, borderBottom: LINE }, { props: { tabs: 'list' } })
export const panel = (state, value, children, base = {}) => col(children, { hidden: true, width: 'fill', ...base }, { props: { tabs: 'panel' }, when: [{ state, is: value, decl: { hidden: false } }] })

// ---------------------------------------------------------------- pictures of the examples
/** The widths scripts/pictures.mjs writes beside each 1200 px picture, as `<name>-<width>.webp`. */
export const PICTURE_WIDTHS = [240, 360, 640]
export const picture = (name, width) => `examples/${name}${width ? '-' + width : ''}.webp`
