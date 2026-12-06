// The site header and footer, the home page and the full comparison page.
import { C, GH, px, pct, PADX, tx, col, row, box, grid, img, link, btn, h1, h2, lead, section, frame, code, T, DOCS, LINE, PAD, ROWPAD, twoUp, half, hrow, headPair, kicker, display, h2big, modelNote, bars, barRows, multiples, SCRIPT_BYTES, tabList, panel } from './lib.mjs'
import { featureIndex } from './features.mjs'

const navLink = (label, to, x = {}) => link(label, to, { size: 15, color: C.mute }, x)
const PHONE_OFF = { hide: { phone: true } }

// The header bar and the footer bar are the same two rows with different content, so they compile to the same classes.
const barRow = (left, links, max) =>
  hrow([left, hrow(links, { align: 'center', gap: 24, wrap: true }, { props: { as: 'nav' }, phone: { gap: 12 } })], { width: 'fill', maxWidth: px(max), align: 'center', justify: 'between', gap: 14, wrap: true, padding: [14, PADX, 14, PADX], borderLeft: LINE, borderRight: LINE }, { slot: { align: 'center' } })

export const header = (max = 1200) =>
  col(
    [barRow(img('culm-logo-reverse.svg', 'Culm', { width: px(162), height: px(47) }, { phone: { width: px(90), height: px(26) } }), [navLink('Home', '/', PHONE_OFF), navLink('WebMCP', '/webmcp'), navLink('Generative UI', '/generative-ui'), navLink('Benchmarks', '/compare', PHONE_OFF), navLink('Docs', DOCS), navLink('GitHub', GH, PHONE_OFF)], max)],
    { width: 'fill', bg: C.bg, color: C.text, align: 'center', borderBottom: LINE },
    { id: 'header', name: 'Header' },
  )

export const footer = (max = 1200) =>
  col(
    [barRow(tx('p', 'Culm · MIT licence', T.small), [navLink('Authoring', '/agents'), navLink('WebMCP', '/webmcp'), navLink('Generative UI', '/generative-ui'), navLink('Reading', '/reading'), navLink('Motion', '/motion'), navLink('Trust', '/trust'), navLink('Benchmarks', '/compare'), navLink('Docs', DOCS), navLink('Brand assets', GH + '/tree/main/docs/brand')], max)],
    { width: 'fill', bg: C.bg, color: C.text, align: 'center', borderTop: LINE },
    { id: 'footer', name: 'Footer' },
  )

// ---------------------------------------------------------------- tabs and bars


// ---------------------------------------------------------------- home page
// Pillar one: the Astro comparison, Culm rerun on main 2026-12-05 (stage-10d-astro-rerun.md), Astro as recorded 2026-11-26.
// Each tab sets one measure; the panel shows it for static sites (against Astro 7.4.13) and motion sites (against Astro + GSAP 3.15.1), side by side.
const A = 'Astro 7.4.13', G = 'Astro + GSAP'
const BENCH = [
  { key: 'session', label: 'Session', title: 'Median agent session per site, 4 briefs', static: ['52.1 s', 52.1, '119.8 s', 119.8, A, '2.3×', 'shorter', 'Recorded 2026-11-26: Culm 68.29 s'], motion: ['90.9 s', 90.9, '114.8 s', 114.8, G, '1.3×', 'shorter', 'Recorded 2026-11-26: Culm 71.13 s'] },
  { key: 'tokens', label: 'Output tokens', title: 'Output tokens the agent wrote, total for 4 sites', static: ['9,982', 9982, '21,224', 21224, A, '2.1×', 'fewer output tokens', 'Recorded 2026-11-26: Culm 13,362'], motion: ['18,425', 18425, '22,585', 22585, G, '1.2×', 'fewer output tokens', 'Recorded 2026-11-26: Culm 12,689'] },
  { key: 'cost', label: 'Cost', title: 'Model cost for 4 sites, cache-aware rates', static: ['$0.1111', 0.1111, '$0.2098', 0.2098, A, '1.9×', 'lower on these briefs', '$1.00 fresh input, $0.05 cached, $5.00 output per 1M tokens'], motion: ['$0.1532', 0.1532, '$0.1588', 0.1588, G, '3.5%', 'inside the run-to-run noise', 'Not a difference to read anything into'] },
  { key: 'paint', label: 'Phone paint', title: 'Largest contentful paint, 390×844, 4× CPU, 150 ms RTT', static: ['210 ms', 210, '426 ms', 426, A, '2×', 'faster first paint', 'Recorded 2026-11-26: Culm 214 ms'], motion: ['214 ms', 214, '442 ms', 442, G, '2.1×', 'faster first paint', 'Recorded 2026-11-26: Culm 218 ms'] },
  { key: 'js', label: 'JavaScript', title: 'JavaScript the built site ships, raw bytes, median', static: ['581 B', 581, '0 B', 0, A, 'Astro', 'ships none: Astro leads', 'Recorded 2026-11-26'], motion: ['7,796 B', 7796, '113,762 B', 113762, G, '14.6×', 'less JavaScript', 'Recorded 2026-11-26: Culm 8,768 B'] },
  { key: 'quality', label: 'Quality', title: 'What both arms passed, and how the designs were judged, 2026-11-26', static: ['8 of 8', 8, '8 of 8', 8, 'Astro', 'Equal', 'functional checks', 'Every site, desktop and phone, none repaired by hand', 'Functional checks'], motion: ['17.875', 17.875, '19.375', 19.375, 'Astro', 'Astro', 'leads on design', 'Blind-judged, out of 20 · 0 wins, 2 ties, 6 losses · not rerun', 'Design score'] },
]
// A tab's panel plays when its tab is chosen: one motion whose trigger is the panel's state value. The two sides rise in turn
// and the four bars slide in from the left of their clipped tracks. With JavaScript off or reduced motion, the panel simply shows.
const fillId = (key, n) => 'bf' + key + n
const onTab = (key) => ({
  trigger: { state: 'bench', is: key },
  steps: [
    { target: 'children', from: { opacity: 0, yPx: 12 }, to: { opacity: 1, yPx: 0 }, durationMs: 220, staggerMs: 40, ease: 'ease-out' },
    ...[0, 1, 2, 3].map((n) => ({ target: { id: fillId(key, n) }, from: { xPercent: -100 }, to: { xPercent: 0 }, durationMs: 240, delayMs: n * 20, ease: 'ease-out' })),
  ],
})
const side = (key, k, [a, an, b, bn, bname, mult, word, note, title]) =>
  col(
    [
      tx('p', title || (k ? 'Motion sites' : 'Static sites'), T.kicker),
      ...barRows([['Culm', a, an, true], [bname, b, bn]], false, (i) => fillId(key, i + 2 * k)),
      hrow([tx('p', mult, T.stat), tx('p', word, T.strong)], { gap: 14, align: 'end', wrap: true }),
      tx('p', note, T.small),
    ],
    { gap: 16 },
    { slot: { grow: 1, basis: pct(50) } },
  )
const benchPanel = (s) =>
  panel('bench', s.key, [
    tx('p', s.title, T.strong),
    row([side(s.key, 0, s.static), side(s.key, 1, s.motion)], { gap: 48, width: 'fill', align: 'start' }, { phone: { direction: 'column', gap: 32 }, motion: onTab(s.key) }),
  ], { gap: 24 })

// The headline's words rise out of a mask when the page loads; each pillar heading does the same when it enters view.
const HEADLINE = { trigger: 'load', steps: [{ target: 'words', from: { yPx: 80 }, to: { yPx: 0 }, durationMs: 350, staggerMs: 20, ease: 'ease-out', mask: true }] }
const PILLAR = { trigger: 'enter-view', steps: [{ target: 'words', from: { yPx: 60 }, to: { yPx: 0 }, durationMs: 350, staggerMs: 30, ease: 'ease-out', mask: true }] }
// Headline figures rise and settle in turn when they enter view. Culm has no counting effect, so nothing pretends to count.
const FIGURES = { trigger: 'enter-view', steps: [{ target: 'children', from: { opacity: 0, yPx: 16, scale: 0.94 }, to: { opacity: 1, yPx: 0, scale: 1 }, durationMs: 350, staggerMs: 50, ease: 'ease-out' }] }

/** A pillar's headline figures: a large value and a short exact label each, no boxes. */
const figures = (items, cols = 2) =>
  grid(
    items.map(([value, label]) => col([tx('p', value, T.head), tx('p', label, T.note)], { gap: 10 })),
    cols,
    { width: 'fill', gap: 32 },
    { tabletCols: 2, phoneCols: 1, motion: FIGURES },
  )
const pillar = (num, title, children) => section([kicker(num), h2big(title, { motion: PILLAR }), ...children], { gap: 36 })
const ctas = (items) => hrow(items.map(([l, to], i) => (i === 0 ? btn(l, to, true) : btn(l, to))), { gap: 16, wrap: true, align: 'center' })

// The three pillars as doors: a number, a short title that links to the pillar's page, one line, one dated figure.
// An amber rule on top; on hover the door slides right and the rule turns cream. They come in, in quick turn, on load.
const DOORS = [
  ['01', 'Faster agents, fewer output tokens', '/compare', 'The same briefs as Astro, passing the same functional checks.', '52.1 s', 'median agent session, against 119.8 s for Astro 7.4.13 · Culm 2026-12-05, Astro 2026-11-26'],
  ['02', 'WebMCP tools', '/webmcp', 'Forms and buttons declared as tools for a visiting agent. Experimental.', '0 B', 'changed on any built page while tools are off'],
  ['03', 'Generative UI', '/generative-ui', 'A product\'s model streams a page, checked line by line.', '72.4', 'code tokens per page, against 241.6 for A2UI · 2026-12-05 · verdict and ruling below'],
]
const DOORS_IN = { trigger: 'load', steps: [{ target: 'children', from: { opacity: 0, xPx: 24 }, to: { opacity: 1, xPx: 0 }, durationMs: 300, staggerMs: 50, ease: 'ease-out' }] }
const door = ([num, title, to, line, value, label]) =>
  col(
    [
      hrow([tx('p', num, T.kicker), link(title + '  →', to, T.doorT, { plain: true })], { gap: 14, align: 'baseline', wrap: true }),
      tx('p', line, T.note),
      hrow([tx('p', value, T.doorFig), tx('p', label, T.small, { slot: { grow: 1, basis: px(160) } })], { gap: 14, align: 'center', width: 'fill' }),
    ],
    { gap: 10, padding: [18, 20, 20, 20], bg: C.inset, borderTop: { width: 2, color: C.amber }, transition: { what: 'all', ms: 160, ease: 'out' } },
    { hover: { move: { x: { n: 6, unit: 'px' }, y: { n: 0, unit: 'px' } }, borderTop: { width: 2, color: C.text } } },
  )

// The four install lines, each its own line so they come in in quick turn on load. The box scrolls sideways on a narrow screen; the page does not.
const INSTALL = ['$ git clone https://github.com/Culmjs/core', '$ cd core && npm ci && npm run pack:all', '$ node packages/tools/bin/culm.js init my-site --from .pack', '$ cd my-site && npm install && npx culm dev']
const LINES_IN = { trigger: 'load', steps: [{ target: 'children', from: { opacity: 0, xPx: -12 }, to: { opacity: 1, xPx: 0 }, durationMs: 250, staggerMs: 40, ease: 'ease-out' }] }
const install = () =>
  box([col(INSTALL.map((l) => tx('code', l, T.codeText)), {}, { motion: LINES_IN })], { bg: C.inset, border: LINE, padding: [18, 20, 18, 20], overflow: 'scroll-x', width: 'fill' })

export const home = () =>
  frame([
    // hero
    section(
      [
        kicker('Open source · MIT · Node.js 22.18+ · not on npm yet'),
        display([{ text: 'The modern JS framework for the AI era' }, { text: '.', style: { color: C.amber } }], { motion: HEADLINE }),
        twoUp(
          half([lead('Your agent edits one JSON document. Culm checks every change and compiles static HTML and CSS. No runtime, no hydration.', 560), col([ctas([['Get started', DOCS], ['Read the docs', DOCS]]), install()], { gap: 24, width: 'fill' })], { gap: 24, justify: 'between' }),
          col(DOORS.map(door), { gap: 12, justify: 'between' }, { slot: { grow: 1, basis: pct(50) }, motion: DOORS_IN }),
          { gap: 40 },
        ),
      ],
      { gap: 40, padding: [104, PADX, 88, PADX] },
    ),
    tx('p', 'Moving on this page: the headline, the three doors, the pillar headings, the figures and both tab panels, each a motion field on its node; choosing a tab plays its panel, and no single animation runs longer than 350 ms. The page\'s inline script, motion host included, is ' + SCRIPT_BYTES['/'].toLocaleString('en-US') + ' bytes in this build. With JavaScript off or reduced motion on, nothing moves and everything is in place.', { ...T.small, padding: [16, PADX, 16, PADX], borderBottom: LINE, width: 'fill' }),

    pillar('01 · For the agent that builds your site', 'Faster builds. Fewer output tokens. The same functional checks.', [
      col(
        [tabList('bench', BENCH.map((s) => [s.key, s.label])), col(BENCH.map(benchPanel), { padding: [32, PADX, 36, PADX], width: 'fill' })],
        { border: LINE, width: 'fill' },
        { id: 'benchtabs', state: [{ name: 'bench', values: BENCH.map((s) => s.key), initial: 'session' }] },
      ),
      tx('p', 'Four static and four motion briefs, built by gpt-6.1-terra at low reasoning. Culm rerun on main 2026-12-05, one session per brief; Astro and Astro + GSAP not rerun (2026-11-26). The design scores were not rerun and favour Astro. Lab results on short briefs, not a framework ranking.', { ...T.note, maxWidth: px(820) }, { slot: { align: 'start' } }),
      ctas([['The full comparison', '/compare'], ['Read the docs', DOCS]]),
    ]),

    pillar('02 · WebMCP · experimental', 'Your forms and buttons, as tools.', [
      figures([
        ['0 B', 'changed on any built page while tools are off: pages and scripts are byte-identical with and without declarations'],
        ['3', 'tool classes: read, send and page. A form, a live load, a click or an island act can be one'],
        ['1 person', 'turns tools on, typing the site\'s name at culm agents on. A remote caller never can'],
        ['Chromium', 'only, launched with the WebMCP testing flag (HeadlessChrome 156). Safari and Firefox not run'],
      ]),
      tx('p', 'Experimental, and it needs the @culmjs/webmcp plug-in. A browser without document.modelContext gets an ordinary page. Nothing measures whether the tools help a visiting agent.', { ...T.note, maxWidth: px(820) }, { slot: { align: 'start' } }),
      ctas([['WebMCP, step by step', '/webmcp'], ['Declared tools in the docs', DOCS + '/actions']]),
    ]),

    pillar('03 · Generative UI', 'A page a model writes, checked line by line.', [
      figures([
        ['72.4', 'code tokens per page, against 241.6 for A2UI and 614.2 for json-render'],
        ['0 of 90', 'pages with a defect, against 14 of 90 for A2UI, all on one brief. json-render: also 0'],
        ['4,315 B', 'renderer, Brotli, against 233,049 B for A2UI and 242,238 B for json-render'],
        ['1 line', 'one operation per line. Every applied line leaves a valid surface; a refused one changes nothing'],
      ]),
      tx('p', 'Render comparison, 2026-12-05: 270 runs, gpt-6.1-terra. The protocol\'s verdict is "advantage not shown", because the defect half could not be measured; the project owner counts the result as favourable, a ruling made after the results were known.', { ...T.note, maxWidth: px(820) }, { slot: { align: 'start' } }),
      ctas([['Generative UI, step by step', '/generative-ui'], ['The record', GH + '/blob/main/docs/comparison/stage-10d-render.md']]),
    ]),

    featureIndex(),

    // start
    twoUp(
      col([h2('Start a site.'), lead('init writes a blank one-page site. dev previews it and reloads on save. Until the packages are on npm, you build them from a checkout.'), ctas([['Quick start', DOCS], ['Source on GitHub', GH]])], { padding: PAD, gap: 28, justify: 'center', align: 'start' }, { slot: { grow: 1, basis: pct(50) } }),
      half([col([code('$ git clone https://github.com/Culmjs/core\n$ cd core && npm ci && npm run pack:all\n$ node packages/tools/bin/culm.js init my-site --from .pack\n$ cd my-site && npm install && npx culm dev')], { padding: PAD, justify: 'center', align: 'start', gap: 28 }, { slot: { grow: 1 } })], { borderLeft: LINE, bg: C.inset }, { phone: { borderLeft: { width: 0, color: C.line } } }),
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
    key: 'read', label: 'Reading', aShort: 'Markdown', a: 'Markdown twin', b: 'The same page as HTML', short: 'HTML', note: 'Reading a built page · 7 pages, 5 questions each, 10 runs per page and arm · 2026-12-05',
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
// One measure as a small multiple: its name and who leads, the two bars on one scale, and what was measured.
const cmpRow = (set, r) => {
  const [label, sub, a, b, av, bv, higher] = r
  const tie = av === bv
  const aWins = !tie && (higher ? av > bv : av < bv)
  const badge = tie ? tx('p', 'Tie', T.note) : aWins ? tx('p', (set.aShort ?? 'Culm') + ' ' + mult(higher ? av / bv : bv / av), T.mult) : tx('p', set.short + ' ' + mult(higher ? bv / av : av / bv), T.strong)
  return col([hrow([tx('p', label, T.strong, { slot: { grow: 1 } }), badge], { gap: 14, width: 'fill', align: 'baseline', wrap: true }), ...barRows([[set.aShort ?? 'Culm', a, av, true], [set.short, b, bv]]), tx('p', sub, T.small)], { gap: 8, width: 'fill' })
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
            col([multiples(s.rows.map((r) => cmpRow(s, r)))], { padding: [24, PADX, 32, PADX], width: 'fill' }),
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
