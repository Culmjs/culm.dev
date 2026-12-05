// The site header and footer, the home page and the full comparison page.
import { C, MONO, GH, px, pct, PADX, tx, col, row, box, img, link, btn, h1, h2, lead, section, frame, code, rtable } from './lib.mjs'

// One object per text style: nodes that share a style share a class, which keeps a page inside Culm's 16,000-byte CSS ceiling.
const T = {
  small: { size: 13, color: C.mute },
  note: { size: 15, lineHeight: 1.5, color: C.mute },
  body: { size: 15, lineHeight: 1.5 },
  strong: { size: 17, weight: 700 },
  key: { size: 15, weight: 700, color: C.amber },
  val: { size: 15, weight: 700, nowrap: true },
  valMute: { size: 15, color: C.mute, nowrap: true },
  mult: { size: 26, weight: 800, letterSpacing: -0.02, color: C.amber, nowrap: true },
  codeText: { font: MONO, size: 13.5, lineHeight: 1.7, nowrap: true, margin: [0, 0, 0, 0] },
}
const DOCS = process.env.CULM_DOCS_URL ?? 'https://docs.culm.dev'
const LINE = { width: 1, color: C.line }
const PAD = [72, PADX, 72, PADX]
const ROWPAD = [16, PADX, 16, PADX]
const NOLEFT = { borderLeft: { width: 0, color: C.line } }

/** Two equal cells side by side that stack on a phone. */
const twoUp = (a, b, base = {}) => row([a, b], { width: 'fill', align: 'stretch', ...base }, { phone: { direction: 'column' } })
const half = (children, base = {}, x = {}) => col(children, base, { ...x, slot: { grow: 1, basis: pct(50) } })
const padded = (children, base = {}, x = {}) => half(children, { padding: PAD, gap: 28, justify: 'center', align: 'start', ...base }, x)
const headPair = (title, text) => twoUp(half([h2(title)]), half([lead(text)]), { gap: 40 })
const paneLabel = (t) => tx('p', t, { ...T.small, padding: ROWPAD, borderBottom: LINE, width: 'fill' })

// Culm stacks a row on a phone unless its phone layer says otherwise; these stay side by side.
const hrow = (children, base = {}, x = {}) => row(children, base, { ...x, phone: { direction: 'row', ...(x.phone || {}) } })
const navLink = (label, to) => link(label, to, { size: 15, color: C.mute })

// The header bar and the footer bar are the same two rows with different content, so they compile to the same classes.
const barRow = (left, links, max) =>
  hrow([left, hrow(links, { align: 'center', gap: 28 }, { props: { as: 'nav' }, phone: { gap: 12, wrap: true } })], { width: 'fill', maxWidth: px(max), align: 'center', justify: 'between', gap: 14, padding: [14, PADX, 14, PADX], borderLeft: LINE, borderRight: LINE }, { slot: { align: 'center' }, phone: { wrap: true } })

export const header = (max = 1200) =>
  col(
    [barRow(img('culm-logo-reverse.svg', 'Culm', { width: px(162), height: px(47) }, { phone: { width: px(90), height: px(26) } }), [navLink('Home', '/'), navLink('Docs', DOCS), navLink('Benchmarks', '/compare'), navLink('GitHub', GH)], max)],
    { width: 'fill', bg: C.bg, color: C.text, align: 'center', borderBottom: LINE },
    { id: 'header', name: 'Header' },
  )

export const footer = (max = 1200) =>
  col(
    [barRow(tx('p', 'Culm · MIT licence', T.small), [navLink('Docs', DOCS), navLink('Benchmarks', '/compare'), navLink('MCP reference', DOCS + '/mcp-server'), navLink('Brand assets', GH + '/tree/main/docs/brand')], max)],
    { width: 'fill', bg: C.bg, color: C.text, align: 'center', borderTop: LINE },
    { id: 'footer', name: 'Footer' },
  )

// ---------------------------------------------------------------- tabs and bars
const tabButton = (state, value, label) => ({
  kind: 'button',
  props: { label, tabs: 'tab' },
  on: [{ on: 'click', do: { set: state, to: value } }],
  style: { base: { bg: C.inset, color: C.mute, radius: 0, padding: 16 }, when: [{ state, is: value, decl: { bg: C.bg, color: C.text } }] },
})
const tabList = (state, tabs) => hrow(tabs.map(([v, l]) => tabButton(state, v, l)), { width: 'fill', bg: C.inset, wrap: true, borderBottom: LINE, padding: [0, PADX, 0, PADX] }, { props: { tabs: 'list' } })
const panel = (state, value, children, base = {}) => col(children, { hidden: true, width: 'fill', ...base }, { props: { tabs: 'panel' }, when: [{ state, is: value, decl: { hidden: false } }] })
const track = (share, strong, h) => box([box([], { width: pct(Math.max(share, 0.6)), height: px(h), bg: strong ? C.amber : C.base })], { bg: C.inset, height: px(h) }, { slot: { grow: 1 } })

const bar = (name, sub, value, share, strong) =>
  hrow([col([tx('p', name, strong ? T.strong : T.note), tx('p', sub, T.small)], { gap: 2, width: px(118) }), track(share, strong, 28), tx('p', value, strong ? T.val : T.valMute, { slot: { basis: px(96) } })], { gap: 14, width: 'fill', align: 'center' })

const HERO = [
  { key: 'build', label: 'Agent build', title: 'Building a site with an agent', unit: 'median seconds per site · lower is better', a: ['Culm', 'JSON over MCP', '68.29 s', 68.29], b: ['Astro', 'v7.4.13', '119.80 s', 119.8], mult: '1.75×', word: 'faster' },
  { key: 'tokens', label: 'Tokens', title: 'Output tokens the agent spent', unit: 'total for 4 sites · lower is better', a: ['Culm', 'JSON over MCP', '13,362', 13362], b: ['Astro', 'v7.4.13', '21,224', 21224], mult: '1.6×', word: 'fewer tokens' },
  { key: 'phone', label: 'Phone paint', title: 'Largest contentful paint', unit: '390×844, 4× CPU, 150 ms RTT · lower is better', a: ['Culm', 'static output', '214 ms', 214], b: ['Astro', 'v7.4.13', '426 ms', 426], mult: '2×', word: 'faster' },
  { key: 'motion', label: 'Motion JS', title: 'JavaScript shipped by a scroll-motion site', unit: 'raw bytes, median · lower is better', a: ['Culm Motion', 'Stage 3', '8,768 B', 8768], b: ['Astro + GSAP', '3.15.1', '113,762 B', 113762], mult: '13×', word: 'less JavaScript' },
]
const heroPanel = (s) =>
  panel('bench', s.key, [
    col([tx('p', s.title, T.strong), tx('p', s.unit, T.small)], { gap: 2 }),
    bar(s.a[0], s.a[1], s.a[2], (s.a[3] / s.b[3]) * 100, true),
    bar(s.b[0], s.b[1], s.b[2], 100, false),
    hrow([tx('p', s.mult, { size: 64, weight: 800, letterSpacing: -0.04, lineHeight: 0.9, color: C.amber }), tx('p', s.word, T.strong)], { gap: 14, align: 'end', wrap: true }),
  ], { gap: 28 })

// ---------------------------------------------------------------- home page parts
const S = (t) => ({ text: t, style: { color: C.amber } })
const NB = '\u00a0'
// The README's first write call, with the string values picked out in amber.
const writeCode = () => {
  const lines = [
    [0, '{ "baseRevision": 0, "page": ', S('"home"'), ','],
    [2, '"ops": [ { "op": ', S('"insert"'), ', "node": {'],
    [4, '"kind": ', S('"column"'), ', "id": ', S('"studio"'), ','],
    [4, '"children": ['],
    [6, '{ "kind": ', S('"text"'), ', "level": ', S('"h1"'), ','],
    [8, '"text": ', S('"Open studio"'), ','],
    [8, '"style": { "size": 160 }, "phone": { "size": 62 } },'],
    [6, '{ "kind": ', S('"text"'), ','],
    [8, '"text": ', S('"Visit us on Saturdays."'), ' }'],
    [4, ']'],
    [2, '} } ] }'],
  ]
  const runs = []
  lines.forEach(([indent, first, ...rest], i) => {
    if (i) runs.push({ br: true })
    runs.push({ text: NB.repeat(indent) + first }, ...rest.map((r) => (typeof r === 'string' ? { text: r } : r)))
  })
  return box([tx('code', runs, T.codeText)], { width: 'fill', overflow: 'scroll-x' })
}

const LEDGER = [
  ['Static sites, against Astro 7.4.13'],
  ['Agent build time, median per site', '68.29 s', '119.80 s', '1.75× faster'],
  ['Output tokens, 4 sites', '13,362', '21,224', '1.6× fewer'],
  ['Cost per site, cache-aware', '$0.0353', '$0.0524', '1.5× cheaper'],
  ['Static export', '0.220 s', '0.441 s', '2× faster'],
  ['Largest contentful paint, throttled phone', '214 ms', '426 ms', '2× faster'],
  ['Motion sites, against Astro + GSAP 3.15.1'],
  ['Shipped JavaScript', '8,768 B', '113,762 B', '13× less'],
  ['Wire transfer, Brotli', '8,154 B', '47,537 B', '5.8× smaller'],
  ['Mobile load', '224.8 ms', '588.0 ms', '2.6× faster'],
  ['Motion engine, against GSAP 3.15.1 + ScrollTrigger'],
  ['Script for a native scroll effect', '304 B', '118,275 B', '389× less'],
  ['Reading a built page, as Markdown against HTML · 2026-12-05'],
  ['Input tokens per request, Claude Sonnet 5.5', '222', '4,755', '21× fewer'],
  ['Input tokens per request, GPT-6.1-terra', '161', '3,216', '20× fewer'],
  ['Correct answers, of 350 asked, either model', '350', '350', 'equal'],
  ['Generating a page, against A2UI · 2026-12-05'],
  ['Code tokens per page', '72', '242', '3.3× fewer'],
  ['Cost per page', '$0.00046', '$0.00168', '3.7× cheaper'],
  ['Renderer size, Brotli', '4,315 B', '233,049 B', '54× smaller'],
  ['Pages with a defect, of 90 runs', '0', '14', 'all on one brief'],
]
const ledger = () =>
  rtable(
    ['Measure', 'Culm', 'Baseline', 'Culm is'],
    LEDGER.map((r) => (r.length === 1 ? [[tx('p', r[0], T.strong)]] : [[tx('p', r[0], T.body)], [tx('p', r[1], T.val)], [tx('p', r[2], T.valMute)], [tx('p', r[3], T.mult)]])),
    { widths: [46, 14, 16, 24], frame: false, pad: [16, 0, 16, 0], headBg: C.bg },
  )

const FEATURES = [
  ['Scroll and entrance motion', 'An animation library and its runtime', 'Motion is a field on the node. CSS-only effects ship 304 B of script, and pages still pass with JavaScript off and reduced motion on.'],
  ['Layout QA', 'Browser tests you write and maintain', '31 checks for overflow, overlap, contrast and tap targets, measured at 1280, 834 and 390 wide, in light and dark, in each text direction.'],
  ['Responsive, dark mode, states', 'Media queries and variants by hand', 'Style layers on every node for tablet, phone, dark mode and hover, pressed and focus.'],
  ['Content that must not vanish', 'Code review', 'Required nodes cannot be removed, hidden or emptied. A site-wide text size range is enforced.'],
  ['Data-driven pages', 'Templates plus fetch code', 'List nodes filter, sort, group and nest over rows you pass in. Rows are checked against declared fields before anything compiles.'],
  ['Shaders and WebAssembly', 'Canvas code and a hand-tuned CSP', 'Opt-in GPU regions and custom GLSL pass a static checker, run in a worker under a generated strict Content Security Policy, and fall back to a static poster.'],
  ['Reading by an agent', 'Scraping the HTML', 'The build can write a Markdown twin of each page and an llms.txt that lists them. On for new projects, off for existing ones.'],
  ['Interfaces a model writes', 'A UI schema and a renderer', 'A product draws a Culm surface in its own page and streams a model\'s operations into it line by line. Each line is checked, then applied or refused with a reason.'],
  ['Tools for visiting agents', 'Hand-written glue', 'A site declares which forms, loads and clicks are tools. Nothing reaches a built page unless tools are on and a plug-in supplies the script (experimental, proved only in Chromium).'],
  ['Serving the MCP server', 'Your own auth plumbing', 'A product can serve Culm\'s MCP server over its own transport and sign-in. A remote caller can never turn tools on.'],
  ['Packages from others', 'Unreviewed dependencies', 'A package is disclosed to a person before approval and the lock file holds the decision. Approval is a disclosure, not a safety review.'],
  ['Existing pages', 'A rewrite', 'Import HTML and CSS, literal JSX or JSONC into editable nodes.'],
  ['Graphics', 'A separate export tool', 'Render any node or section to a checked PNG, WebP or SVG.'],
  ['History and undo', 'Git discipline', 'Revisions with diff and restore. A batch is saved whole or not at all.'],
  ['Safe output', 'Sanitizers and care', 'One HTML writer with one escape function. The same document compiles to the same bytes, and the build makes no network request.'],
]
const featureTable = () =>
  rtable(
    ['You need', 'Usually', 'In Culm'],
    FEATURES.map(([need, usual, culm]) => [[tx('p', need, T.strong)], [tx('p', usual, T.note)], [tx('p', culm, T.body)]]),
    { widths: [25, 25, 50], frame: false, pad: [16, 0, 16, 0], headBg: C.bg },
  )

const shot = (file, alt, name, sub) =>
  half([img(file, alt, { width: 'fill', aspect: 1.6, border: LINE }, { props: { fit: 'cover' } }), hrow([tx('p', name, T.strong), tx('p', sub, T.small)], { justify: 'between', gap: 14, wrap: true, width: 'fill', align: 'baseline' })], { gap: 14 })

const tool = (name, what) => row([tx('p', name, { ...T.key, width: px(96) }), tx('p', what, T.body, { slot: { grow: 1 } })], { gap: 14, padding: ROWPAD, borderTop: LINE, width: 'fill', align: 'baseline' })

export const home = () =>
  frame([
    // hero
    twoUp(
      padded([
        h1([{ text: 'The modern JS framework for the AI era' }, { text: '.', style: { color: C.amber } }]),
        lead('Your agent edits one JSON document. Culm checks every change and compiles static HTML and CSS. No runtime, no hydration.'),
        hrow([btn('Get started', DOCS, true), link('Read the docs', DOCS, { size: 15 })], { gap: 28, wrap: true, align: 'center' }),
        code('$ git clone https://github.com/Culmjs/core\n$ cd core && npm ci && npm run pack:all'),
        tx('p', 'Open source · MIT · Node.js 22.18+ · not on npm yet', T.small),
      ]),
      half(
        [
          tabList('bench', HERO.map((s) => [s.key, s.label])),
          col(
            [...HERO.map(heroPanel), hrow([tx('p', 'Recorded 2026-11-26: gpt-6.1-terra at low reasoning, 4 sites per arm. Culm was rerun on 2026-12-05; see the full comparison.', T.small, { slot: { grow: 1 } }), link('Full comparison', '/compare', { size: 15 })], { justify: 'between', gap: 14, wrap: true, width: 'fill', align: 'baseline' })],
            { padding: PAD, gap: 28, justify: 'center', align: 'start' },
            { slot: { grow: 1 } },
          ),
        ],
        { borderLeft: LINE },
        { id: 'benchtabs', state: [{ name: 'bench', values: HERO.map((s) => s.key), initial: 'build' }], phone: NOLEFT },
      ),
      { borderBottom: LINE },
    ),

    // the idea
    section([
      tx('p', 'The idea in three sentences', T.note),
      col(
        [
          ['1', 'A site is one versioned JSON document.'],
          ['2', 'People and agents change the document, never page code.'],
          ['3', 'Culm checks the document and compiles it to static HTML and CSS, and it compiles nothing from a document that has problems.'],
        ].map(([n, t]) =>
          row([tx('p', n, { ...T.key, width: px(96) }), tx('p', t, { size: 32, weight: 600, lineHeight: 1.2 }, { slot: { grow: 1 }, phone: { size: 22 } })], { gap: 14, padding: [28, 0, 28, 0], borderTop: LINE, width: 'fill', align: 'baseline' }),
        ),
        { width: 'fill' },
      ),
    ]),

    // demo
    col(
      [
        col([h2('The agent writes JSON. Visitors get HTML.'), lead('One write call appends a section. Culm validates it against the document, then the compiler turns it into markup and CSS.')], { padding: PAD, gap: 14 }),
        twoUp(
          half([paneLabel('write · culm mcp'), col([writeCode()], { padding: PAD, width: 'fill', justify: 'center' }, { slot: { grow: 1 } })], { bg: C.inset }),
          half(
            [
              paneLabel('dist/index.html · no script needed to read it'),
              col(
                [tx('p', 'Open studio', { size: 88, lineHeight: 0.92 }, { phone: { size: 54 } }), tx('p', 'Visit us on Saturdays.', T.strong)],
                { padding: PAD, gap: 14, justify: 'center', align: 'start', bg: C.text, color: C.bg, font: 'sys:serif', width: 'fill', overflow: 'clip' },
                { slot: { grow: 1 } },
              ),
            ],
            { borderLeft: LINE },
            { phone: NOLEFT },
          ),
          { borderTop: LINE },
        ),
        tool('refused', [{ text: 'POLICY_VIOLATION · rule textRange · allowed 11 to 96. ', style: { weight: 700 } }, { text: 'What the agent gets back if the site caps text size. A write that breaks a rule saves nothing.', style: { color: C.mute } }]),
      ],
      { width: 'fill', borderBottom: LINE },
      { props: { as: 'section' } },
    ),

    // numbers
    section([
      headPair('Faster to build. Lighter to ship.', 'One agent built the same briefs with Culm and with Astro, and with GSAP for scroll motion: 16 live sessions recorded 2026-11-26, measured in headless Chromium. The reading and generating rows are from 2026-12-05.'),
      ledger(),
      hrow([btn('See the full comparison', '/compare', true), tx('p', 'Every row, the method, the 2026-12-05 rerun of Culm, and the rows where Astro leads.', T.note)], { gap: 28, wrap: true, align: 'center' }),
    ]),

    // features
    section([headPair('Nothing left on the table.', 'Agent-first is not a smaller framework. What you would bolt on to a static site is already part of the document, and already checked.'), featureTable()]),

    // gallery
    section([
      headPair('Built by an agent in about a minute.', 'Four briefs from the trial. Each started from a blank home page with a four-minute limit. Every site passed the functional checks and none was repaired by hand.'),
      twoUp(shot('low-tide.webp', 'Low Tide, a field notebook site with marine-blue tide contours, built with Culm', 'Low Tide', 'Shoreline field station'), shot('relay-fm.webp', 'Relay FM, a gig-poster radio schedule with a waveform and lime timetable, built with Culm', 'Relay FM', 'Late-night radio station'), { gap: 40 }),
      twoUp(shot('hem-club.webp', 'Hem Club, a printed repair ticket with a serrated stamp and serif menu, built with Culm', 'Hem Club', 'Clothing repair cooperative'), shot('kiln-index.webp', 'Kiln Index, a ceramics catalogue with three mineral swatches on warm paper, built with Culm', 'Kiln Index', 'Architectural ceramics studio'), { gap: 40 }),
    ]),

    // agents
    twoUp(
      padded([h2('Six tools over MCP. No accounts.'), lead('Register one stdio server in your agent host. It runs from your site folder and signs no one in.'), code('command   <site>/node_modules/.bin/culm\narguments ["mcp"]\ndirectory <site>'), link('MCP reference', DOCS + '/mcp-server', { size: 15 })]),
      half(
        [
          tool('describe', 'Get the revision and pages.'),
          tool('write', 'Apply up to 32 ordered JSON edits: insert, update, move, remove, theme and pages.'),
          tool('find', 'List sections or look up the node to change.'),
          tool('measure', 'Check the rendered layout in Chromium, including at phone width.'),
          tool('render', 'Export a node or section as a checked PNG, WebP or SVG.'),
          tool('build', 'Export the checked site.'),
        ],
        { borderLeft: LINE, justify: 'center' },
        { phone: NOLEFT },
      ),
      { borderBottom: LINE },
    ),

    // start
    twoUp(
      padded([h2('Start a site.'), lead('init writes a blank one-page site. dev previews it and reloads on save. Until the packages are on npm, you build them from a checkout.'), hrow([btn('Quick start', DOCS, true), link('Source on GitHub', GH, { size: 15 })], { gap: 28, wrap: true, align: 'center' })]),
      half([paneLabel('in your terminal'), col([code('$ node packages/tools/bin/culm.js init my-site --from .pack\n$ cd my-site && npm install\n$ npx culm dev')], { padding: PAD, justify: 'center', align: 'start', gap: 28 }, { slot: { grow: 1 } })], { borderLeft: LINE, bg: C.inset }, { phone: NOLEFT }),
    ),
  ])

// ---------------------------------------------------------------- comparison page
const SETS = [
  {
    key: 'main', label: 'Culm now', a: 'Culm on main · 2026-12-05', b: 'Astro · Astro + GSAP, recorded 2026-11-26', short: 'Astro', note: 'Culm rerun on main, 8 sessions, one per brief · Astro as recorded',
    foot: 'Culm was rerun on 2026-12-05, one session per brief, so a single draw can move a lot. Astro and Astro + GSAP were not rerun: their figures are from the 2026-11-26 trial. The motion cost margin (3.5%) is inside the run-to-run noise. Design scores were not rerun; the recorded scores favour Astro (Culm 17.875, Astro 19.375, out of 20). Cost uses cache-aware rates per 1M tokens: $1.00 fresh input, $0.05 cached read, $5.00 output.',
    rows: [
      ['Static: agent build time', 'Median per site, 4 briefs', '52.1 s', '119.8 s', 52.1, 119.8],
      ['Static: output tokens', 'Total for 4 sites', '9,982', '21,224', 9982, 21224],
      ['Static: cost', 'Cache-aware rates, 4 sites', '$0.1111', '$0.2098', 0.1111, 0.2098],
      ['Static: mobile LCP', '390×844, 4× CPU, 150 ms RTT', '210 ms', '426 ms', 210, 426],
      ['Motion: agent build time', 'Median per site, 4 briefs', '90.9 s', '114.8 s', 90.9, 114.8],
      ['Motion: output tokens', 'Total for 4 sites', '18,425', '22,585', 18425, 22585],
      ['Motion: cost', 'Cache-aware rates, 4 sites', '$0.1532', '$0.1588', 0.1532, 0.1588],
      ['Motion: shipped raw JS', 'Median', '7,796 B', '113,762 B', 7796, 113762],
      ['Motion: mobile LCP', '390×844, 4× CPU, 150 ms RTT', '214 ms', '442 ms', 214, 442],
    ],
  },
  {
    key: 'read', label: 'Reading', a: 'Markdown twin', b: 'The same page as HTML', short: 'HTML', note: 'Reading a built page · 7 pages, 5 questions each, 10 runs per page and arm · 2026-12-05',
    foot: 'Two models, each its own comparison, with the same settings for both arms. Both forms scored 350 of 350 for both models, so the result shows no loss from Markdown, not a gain in answers. The HTML in the test is mostly inline CSS and JavaScript, which is why the token ratio is so large; it is not a typical page. Tokens are counted with o200k_base.',
    rows: [
      ['Input tokens, Claude Sonnet 5.5', 'Per request: one page, five questions', '222', '4,755', 222, 4755],
      ['Input tokens, GPT-6.1-terra', 'Per request: one page, five questions', '161', '3,216', 161, 3216],
      ['Correct answers, Claude Sonnet 5.5', 'Of 350 asked · higher is better', '350', '350', 350, 350, true],
      ['Correct answers, GPT-6.1-terra', 'Of 350 asked · higher is better', '350', '350', 350, 350, true],
      ['Page tokens, 7 pages', 'The pages themselves', '404', '21,787', 404, 21787],
    ],
  },
  {
    key: 'render', label: 'Generated UI', a: 'Culm, outline format', b: 'A2UI · json-render', short: 'The other arm', note: 'A model writes a page, three formats · 6 briefs, 15 runs each, 270 runs · 2026-12-05',
    foot: 'One model, gpt-6.1-terra. By the protocol\'s own rule the defect half of this comparison could not be tested (no arm had a defect in the pilot), so the protocol\'s verdict is "advantage not shown"; the project owner counts the result as favourable. The 14 A2UI defects are all on one brief, because its basic catalogue has no responsive grid. The briefs and the outline format\'s instructions were revised after an earlier comparison, so the design is not independent of it.',
    rows: [
      ['Code tokens per page, against A2UI', 'Mean of 90 runs', '72.4', '241.6', 72.4, 241.6],
      ['Code tokens per page, against json-render', 'Mean of 90 runs', '72.4', '614.2', 72.4, 614.2],
      ['Cost per page, against A2UI', 'Mean of 90 runs', '$0.00046', '$0.00168', 0.00046, 0.00168],
      ['Cost per page, against json-render', 'Mean of 90 runs', '$0.00046', '$0.00350', 0.00046, 0.0035],
      ['Pages with a defect, against A2UI', 'Of 90 runs', '0', '14', 0, 14],
      ['Pages with a defect, against json-render', 'Of 90 runs', '0', '0', 0, 0],
      ['Renderer size, against A2UI', 'Brotli', '4,315 B', '233,049 B', 4315, 233049],
      ['Renderer size, against json-render', 'Brotli', '4,315 B', '242,238 B', 4315, 242238],
    ],
  },
  {
    key: 'static', label: 'Static, 2026-11-26', a: 'Culm', b: 'Astro 7.4.13', short: 'Astro', note: '4 editorial briefs per arm · static output',
    foot: 'Culm builders made 0 shell calls and had 5 MCP writes refused by validation. Astro builders made 42 shell calls and had none refused. Cost uses cache-aware rates per 1M tokens: $1.00 fresh input, $0.05 cached read, $5.00 output.',
    rows: [
      ['Functional passes', 'Desktop and phone · higher is better', '4/4', '4/4', 4, 4, true],
      ['Agent build time', 'Median per site', '68.29 s', '119.80 s', 68.29, 119.8],
      ['Output tokens', 'Total for 4 sites', '13,362', '21,224', 13362, 21224],
      ['Input tokens', 'Total for 4 sites, fresh and cached', '483,591', '612,624', 483591, 612624],
      ['Cost per site', 'Cache-aware rates', '$0.0353', '$0.0524', 0.0353, 0.0524],
      ['Static CLI export', 'Median', '0.220 s', '0.441 s', 0.22, 0.441],
      ['Mobile LCP', '390×844, 4× CPU, 150 ms RTT', '214.0 ms', '426.0 ms', 214, 426],
      ['Desktop LCP', '1280×900, 1×', '24.0 ms', '40.0 ms', 24, 40],
      ['Brotli-5 wire transfer', 'Median', '3,981 B · 1 request', '3,803 B · 2 requests', 3981, 3803],
      ['Shipped raw JS', 'Median', '581 B', '0 B', 581, 0],
    ],
  },
  {
    key: 'motion', label: 'Motion, 2026-11-26', a: 'Culm Motion (Stage 3)', b: 'Astro + GSAP 3.15.1', short: 'Astro + GSAP', note: '4 scroll and motion choreography briefs per arm',
    foot: 'The gate checks motion, the page with JavaScript off, and reduced-motion behaviour. Cost uses cache-aware rates per 1M tokens: $1.00 fresh input, $0.05 cached read, $5.00 output.',
    rows: [
      ['Motion + JS-off + reduced-motion gate', 'Sites passing · higher is better', '4/4', '3/4', 4, 3, true],
      ['Agent build time', 'Median per site', '71.13 s', '114.81 s', 71.13, 114.81],
      ['Output tokens', 'Total for 4 sites', '12,689', '22,585', 12689, 22585],
      ['Input tokens', 'Total for 4 sites, fresh and cached', '375,538', '402,260', 375538, 402260],
      ['Fresh input tokens', 'Total for 4 sites', '49,010', '27,092', 49010, 27092],
      ['Cost per site', 'Cache-aware rates', '$0.0322', '$0.0397', 0.0322, 0.0397],
      ['Shipped raw JS', 'Median', '8,768 B', '113,762 B', 8768, 113762],
      ['Brotli-5 wire transfer', 'Median', '8,154 B · 1 request', '47,537 B · 3 requests', 8154, 47537],
      ['Mobile LCP', '390×844, 4× CPU, 150 ms RTT', '218.0 ms', '442.0 ms', 218, 442],
      ['Mobile load', '390×844, 4× CPU, 150 ms RTT', '224.8 ms', '588.0 ms', 224.8, 588],
    ],
  },
  {
    key: 'engine', label: 'Motion engine, 2026-11-26', a: 'Culm', b: 'GSAP 3.15.1 + ScrollTrigger', short: 'GSAP', note: 'Controlled scenes · median of 5 cold Chromium runs',
    foot: 'Identical layout geometry per scene: native is a CSS view() opacity scroll, box a 500 px enter-view travel, panel a 900 px pinned scaleX scrub, type a 10-letter masked stagger.',
    rows: [
      ['native · raw JS', 'Culm Tier-1 CSS view()', '304 B', '118,275 B', 304, 118275],
      ['box · raw JS', 'Culm Tier-2 WAAPI host', '8,490 B', '118,254 B', 8490, 118254],
      ['native · mobile load', '4× CPU', '204.6 ms', '575.0 ms', 204.6, 575],
      ['box · mobile load', '4× CPU', '212.5 ms', '571.4 ms', 212.5, 571.4],
      ['panel · mobile load', '4× CPU', '216.1 ms', '593.3 ms', 216.1, 593.3],
      ['type · mobile load', '4× CPU', '210.0 ms', '574.2 ms', 210, 574.2],
      ['panel · sweep script', 'Desktop', '5.33 ms', '7.84 ms', 5.33, 7.84],
      ['type · sweep script', 'Mobile, 4× CPU', '20.62 ms', '6.34 ms', 20.62, 6.34],
      ['type · heap', 'Desktop', '1,299 KiB', '2,345 KiB', 1299, 2345],
    ],
  },
]
const mult = (x) => (!isFinite(x) || x <= 0 ? 'ahead' : x >= 100 ? Math.round(x) + '× ahead' : x >= 10 ? x.toFixed(1) + '× ahead' : x.toFixed(2) + '× ahead')
// bar widths are rounded to whole percents so rows with the same share reuse one class
const share = (v, max) => Math.max(1, Math.round((v / max) * 100))
const cmpRow = (set, r) => {
  const [label, sub, a, b, av, bv, higher] = r
  const max = Math.max(av, bv) || 1
  const tie = av === bv
  const aWins = !tie && (higher ? av > bv : av < bv)
  const badge = tie ? tx('p', 'Tie', T.note) : aWins ? tx('p', 'Culm ' + mult(higher ? av / bv : bv / av), T.mult) : tx('p', set.short + ' ' + mult(higher ? bv / av : av / bv), T.strong)
  const line = (v, text, strong) => hrow([track(share(v, max), strong, 16), tx('p', text, strong ? T.val : T.valMute, { slot: { basis: px(190) } })], { gap: 14, width: 'fill', align: 'center' })
  return twoUp(half([row([col([tx('p', label, T.strong), tx('p', sub, T.small)], { gap: 2 }, { slot: { grow: 1 } }), badge], { gap: 14, width: 'fill', align: 'start' })]), half([line(av, a, true), line(bv, b, false)], { gap: 14 }), { gap: 40, padding: ROWPAD, borderTop: LINE })
}
const legend = (color, label) => hrow([box([], { width: px(14), height: px(14), bg: color }), tx('p', label, T.body)], { gap: 14, align: 'center' })

export const compare = () =>
  frame([
    section([h1('Culm against the alternatives, every number'), lead('The same agent, the same briefs, a different framework; and what a model reads or writes with Culm. Each tab has its date and its limits. In the 2026-11-26 trial all 16 sessions passed the functional checks and none was repaired by hand.', 720)]),
    col(
      [
        tabList('cmp', SETS.map((s) => [s.key, s.label])),
        ...SETS.map((s) =>
          panel('cmp', s.key, [
            row([tx('p', s.note + ' · lower is better unless a row says otherwise', T.note, { slot: { grow: 1 } }), legend(C.amber, s.a), legend(C.base, s.b)], { gap: 28, wrap: true, padding: ROWPAD, width: 'fill', align: 'center' }),
            ...s.rows.map((r) => cmpRow(s, r)),
            tx('p', s.foot, { ...T.note, padding: ROWPAD, borderTop: LINE, width: 'fill' }),
          ]),
        ),
      ],
      { width: 'fill', borderBottom: LINE },
      { id: 'cmptabs', state: [{ name: 'cmp', values: SETS.map((s) => s.key), initial: 'main' }], props: { as: 'section' } },
    ),
    section([
      h2('How to read this comparison.'),
      row(
        [
          ['Same assignment, different tools', 'Each builder was gpt-6.1-terra at low reasoning in Codex CLI 0.171.0 with host skills disabled. Each began with a blank home page, the same required copy and mail link, three ordered sections, system fonts and local artwork. Culm builders used the JSON MCP tools. Astro builders edited local Astro and CSS files.'],
          ['Checked in a real browser', 'Chromium verified the required visible copy, the working mail link, no horizontal scrolling, no blocked requests and no browser errors at desktop and phone width. Every site passed, and none was repaired by hand.'],
          ['Lab results, not a ranking', 'Visitor timings are cold Chromium navigations over local HTTP with Brotli. The phone profile used 4× CPU slowdown and 150 ms latency. Short briefs are useful evidence, not a general framework ranking.'],
        ].map(([t, b]) => col([tx('h3', t, T.strong), tx('p', b, T.note)], { gap: 14 }, { slot: { grow: 1, basis: pct(33) } })),
        { gap: 40, width: 'fill', align: 'start' },
        { phone: { direction: 'column' } },
      ),
      hrow([btn('Per-brief data on GitHub', GH + '/blob/main/docs/comparison/README.md', true), link('Back to Culm', '/', { size: 15 }), link('Method and records', GH + '/tree/main/docs/comparison', { size: 15 })], { gap: 28, wrap: true, align: 'center' }),
    ]),
  ])
