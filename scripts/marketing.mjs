// The site header and footer, the home page and the full comparison page.
import { C, GH, px, pct, PADX, tx, col, row, box, grid, img, link, btn, h1, h2, lead, section, frame, code, T, DOCS, LINE, PAD, ROWPAD, twoUp, half, hrow, headPair, kicker, display, h2big, modelNote, bars, barRows, multiples, SCRIPT_BYTES, tabList, panel, specs, rtable } from './lib.mjs'
import { featureIndex } from './features.mjs'
import { examplesBand } from './examples.mjs'

const navLink = (label, to, x = {}) => link(label, to, { size: 15, color: C.mute }, x)
const PHONE_OFF = { hide: { phone: true } }

// The header bar and the footer bar are the same two rows with different content, so they compile to the same classes.
const barRow = (left, links, max, tablet) =>
  hrow([left, hrow(links, { align: 'center', gap: 24, wrap: true }, { props: { as: 'nav' }, phone: { gap: 12 }, ...(tablet ? { tablet } : {}) })], { width: 'fill', maxWidth: px(max), align: 'center', justify: 'between', gap: 14, wrap: true, padding: [14, PADX, 14, PADX], borderLeft: LINE, borderRight: LINE }, { slot: { align: 'center' } })

// Four links do not fit beside the logo on a phone, so WebMCP is left to the footer and the home page there.
export const header = (max = 1200) =>
  col(
    [barRow(img('culm-logo-reverse.svg', 'Culm, home', { width: px(162), height: px(47) }, { props: { link: { page: '/' } }, phone: { width: px(90), height: px(26) } }), [navLink('Home', '/', PHONE_OFF), navLink('Examples', '/examples'), navLink('WebMCP', '/webmcp', PHONE_OFF), navLink('Generative UI', '/generative-ui'), navLink('Benchmarks', '/compare', PHONE_OFF), navLink('Docs', DOCS), navLink('GitHub', GH, PHONE_OFF)], max, { gap: 16 })],
    { width: 'fill', bg: C.bg, color: C.text, align: 'center', borderBottom: LINE },
    { id: 'header', name: 'Header' },
  )

export const footer = (max = 1200) =>
  col(
    [barRow(tx('p', 'Culm · MIT licence', T.small), [navLink('Examples', '/examples'), navLink('Get started', '/start'), navLink('Authoring', '/agents'), navLink('WebMCP', '/webmcp'), navLink('Generative UI', '/generative-ui'), navLink('Reading', '/reading'), navLink('Motion', '/motion'), navLink('Trust', '/trust'), navLink('Benchmarks', '/compare'), navLink('Docs', DOCS), navLink('Brand assets', GH + '/tree/main/docs/brand'), navLink('Cookie choice', '#culm-consent')], max)],
    { width: 'fill', bg: C.bg, color: C.text, align: 'center', borderTop: LINE },
    { id: 'footer', name: 'Footer' },
  )

// ---------------------------------------------------------------- tabs and bars


// ---------------------------------------------------------------- home page
// Pillar one: the Astro comparison, Culm rerun on main (stage-10d-astro-rerun.md) against Astro as recorded in the earlier trial. No dates on the page: the owner reports results as they stand.
// Each tab sets one measure; the panel shows it for static sites (against Astro 7.4.13) and motion sites (against Astro + GSAP 3.15.1), side by side.
const A = 'Astro 7.4.13', G = 'Astro + GSAP'
const BENCH = [
  { key: 'session', label: 'Session', title: 'Median agent session per site, 4 briefs', static: ['52.1 s', 52.1, '119.8 s', 119.8, A, '2.3×', 'shorter', 'Median of 4 briefs'], motion: ['90.9 s', 90.9, '114.8 s', 114.8, G, '1.3×', 'shorter', 'Median of 4 briefs'] },
  { key: 'tokens', label: 'Output tokens', title: 'Output tokens the agent wrote, total for 4 sites', static: ['9,982', 9982, '21,224', 21224, A, '2.1×', 'fewer output tokens', 'What the agent wrote, not what it read'], motion: ['18,425', 18425, '22,585', 22585, G, '1.2×', 'fewer output tokens', 'What the agent wrote, not what it read'] },
  { key: 'cost', label: 'Cost', title: 'Model cost for 4 sites, cache-aware rates', static: ['$0.1111', 0.1111, '$0.2098', 0.2098, A, '1.9×', 'lower on these briefs', '$1.00 fresh input, $0.05 cached, $5.00 output per 1M tokens'], motion: ['$0.1532', 0.1532, '$0.1588', 0.1588, G, '3.5%', 'inside the run-to-run noise', 'Not a difference to read anything into'] },
  { key: 'paint', label: 'Phone paint', title: 'Largest contentful paint, 390×844, 4× CPU, 150 ms RTT', static: ['210 ms', 210, '426 ms', 426, A, '2×', 'faster LCP', '390×844, 4× CPU, 150 ms RTT'], motion: ['214 ms', 214, '442 ms', 442, G, '2.1×', 'faster LCP', '390×844, 4× CPU, 150 ms RTT'] },
  { key: 'js', label: 'JavaScript', title: 'JavaScript the built site ships, raw bytes, median', static: ['581 B', 581, '0 B', 0, A, 'Astro', 'ships none: Astro leads', 'A static Astro site needs no script'], motion: ['7,796 B', 7796, '113,762 B', 113762, G, '14.6×', 'less JavaScript', 'Raw bytes, median'] },
  { key: 'quality', label: 'Quality', title: 'What both arms passed, and how the designs were judged', static: ['8 of 8', 8, '8 of 8', 8, 'Astro', 'Equal', 'functional checks', 'Every site, desktop and phone, none repaired by hand', 'Functional checks'], motion: ['17.875', 17.875, '19.375', 19.375, 'Astro', 'Astro', 'leads on design', 'Blind-judged, out of 20 · 0 wins, 2 ties, 6 losses · not rerun', 'Design score'] },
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

// The headline rises as one block: its amber full stop is a run of its own, and Culm does not split a word made of two runs. A pillar heading's words rise out of a mask when it enters view.
const HEADLINE = { trigger: 'load', steps: [{ target: 'self', from: { yPx: 48, opacity: 0 }, to: { yPx: 0, opacity: 1 }, durationMs: 350, ease: 'ease-out' }] }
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
// No `balance` here: a balanced text can wrap in another way once it is split, and Culm then leaves it still.
const pillar = (num, title, children) => section([kicker(num), h2big(title, { motion: PILLAR, balance: false }), ...children], { gap: 36 })
const ctas = (items) => hrow(items.map(([l, to], i) => (i === 0 ? btn(l, to, true) : btn(l, to))), { gap: 16, wrap: true, align: 'center' })

// The three pillars as doors: a number, a short title that links to the pillar's page, one line, one dated figure.
// An amber rule on top; on hover the door slides right and the rule turns cream. They come in, in quick turn, on load.
const DOORS = [
  ['01', 'Faster agents, fewer output tokens', '/compare', 'The same briefs as Astro, passing the same functional checks.', '52.1 s', 'median agent session, against 119.8 s for Astro 7.4.13'],
  ['02', 'WebMCP tools', '/webmcp', 'Forms and buttons declared as tools for a visiting agent. Experimental.', '0 B', 'changed on any built page while tools are off'],
  ['03', 'Generative UI', '/generative-ui', 'A product\'s model streams a page, checked line by line.', '72.4', 'code tokens per page, against 241.6 for A2UI · verdict and ruling below'],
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

// The install lines, each its own line so they come in in quick turn on load. The box scrolls sideways on a narrow screen; the page does not.
const INSTALL = ['$ npx culmjs init my-site', '$ cd my-site && npm install', '$ npm run dev']
const LINES_IN = { trigger: 'load', steps: [{ target: 'children', from: { opacity: 0, xPx: -12 }, to: { opacity: 1, xPx: 0 }, durationMs: 250, staggerMs: 40, ease: 'ease-out' }] }
const install = () =>
  box([col(INSTALL.map((l) => tx('code', l, T.codeText)), {}, { motion: LINES_IN })], { bg: C.inset, border: LINE, padding: [18, 20, 18, 20], overflow: 'scroll-x', width: 'fill' })

export const home = () =>
  frame([
    // hero
    section(
      [
        kicker('Open source · MIT · Node.js 22.18+ · beta on npm'),
        display([{ text: 'The modern JS framework for the AI era' }, { text: '.', style: { color: C.amber } }], { motion: HEADLINE }),
        twoUp(
          half([lead('Your agent edits one JSON document. Culm checks every change and compiles static HTML and CSS. No runtime, no hydration.', 560), col([install(), ctas([['Get started', '/start'], ['Read the docs', DOCS]])], { gap: 24, width: 'fill' })], { gap: 24, justify: 'between' }),
          col(DOORS.map(door), { gap: 12, justify: 'between' }, { slot: { grow: 1, basis: pct(50) }, motion: DOORS_IN }),
          { gap: 40 },
        ),
      ],
      { gap: 40, padding: [104, PADX, 88, PADX] },
    ),
    tx('p', 'Moving on this page: the headline, the three doors, the pillar headings, the figures and both tab panels, each a motion field on its node; choosing a tab plays its panel, and no single animation runs longer than 350 ms. The page\'s inline script, motion host included, is ' + SCRIPT_BYTES['/'].toLocaleString('en-US') + ' bytes in this build. With JavaScript off or reduced motion on, nothing moves and everything is in place.', { ...T.small, padding: [16, PADX, 16, PADX], borderBottom: LINE, width: 'fill' }),
    examplesBand(),

    pillar('01 · For the agent that builds your site', 'Faster builds. Fewer output tokens. The same functional checks.', [
      col(
        [tabList('bench', BENCH.map((s) => [s.key, s.label])), col(BENCH.map(benchPanel), { padding: [32, PADX, 36, PADX], width: 'fill' })],
        { border: LINE, width: 'fill' },
        { id: 'benchtabs', state: [{ name: 'bench', values: BENCH.map((s) => s.key), initial: 'session' }] },
      ),
      tx('p', 'Four static and four motion briefs, built by gpt-6.1-terra at low reasoning. Culm rerun on main, one session per brief; the Astro and Astro + GSAP figures come from an earlier trial and were not rerun. The design scores were not rerun and favour Astro. Lab results on short briefs, not a framework ranking.', { ...T.note, maxWidth: px(820) }, { slot: { align: 'start' } }),
      ctas([['The full comparison', '/compare'], ['Read the docs', DOCS]]),
    ]),

    pillar('02 · WebMCP · experimental', 'Your forms and buttons, as tools.', [
      figures([
        ['0 B', 'changed on any built page while tools are off: pages and scripts are byte-identical with and without declarations'],
        ['3', 'tool classes: read, send and page. A form, a live load, a click, a link or an island act can be one'],
        ['1 person', 'turns tools on, typing the site\'s name at culm agents on. A remote caller never can'],
        ['Chromium', 'only, launched with the WebMCP testing flags (HeadlessChrome 156, Chrome 158). Safari and Firefox not run'],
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
      tx('p', 'Render comparison: 270 runs, gpt-6.1-terra. The protocol\'s verdict is "advantage not shown", because the defect half could not be measured; the project owner counts the result as favourable, a ruling made after the results were known.', { ...T.note, maxWidth: px(820) }, { slot: { align: 'start' } }),
      ctas([['Generative UI, step by step', '/generative-ui'], ['The record', GH + '/blob/main/docs/comparison/stage-10d-render.md']]),
    ]),

    section([
      headPair('New in 0.0.1-beta.11.', 'What a site can do now that it could not before. The changelog has every change, and what to look at before you upgrade.'),
      specs([
        ['Lists a visitor can work', 'Filter, search and sort the rows of a list, a table or a grid, with a count of what shows, and a menu or a dialog in each row.'],
        ['A page for each row', 'One page file builds an article, a product or a person for every row of your data.'],
        ['Forms that follow the answers', 'Questions that depend on others, steps that check themselves, hints and errors on the field, and dates that know today.'],
        ['One folder, several languages', 'Each page in its language and direction, with a sitemap, share cards and structured data for search engines.'],
        ['Tools that answer', 'A declared tool brings back what the server said, asks a list its own questions, follows links and works in a list\'s row.'],
        ['Surfaces that live on', 'Replace a whole tree in one operation, refuse answers that came too late, and let people move rows.'],
      ]),
      ctas([['The changelog', GH + '/blob/main/CHANGELOG.md'], ['Read the docs', DOCS]]),
    ]),

    featureIndex(),

    // start
    twoUp(
      col([h2('Start a site.'), lead('init writes a blank one-page site. dev previews it and reloads on save.'), ctas([['Quick start', DOCS], ['Source on GitHub', GH]])], { padding: PAD, gap: 28, justify: 'center', align: 'start' }, { slot: { grow: 1, basis: pct(50) } }),
      half([col([code('$ npx culmjs init my-site\n$ cd my-site && npm install\n$ npm run dev')], { padding: PAD, justify: 'center', align: 'start', gap: 28 }, { slot: { grow: 1 } })], { borderLeft: LINE, bg: C.inset }, { phone: { borderLeft: { width: 0, color: C.line } } }),
    ),
  ])

// ---------------------------------------------------------------- comparison page
// One panel per part of Culm, current figures only, no dates. Each part keeps one provenance note: what was measured and its limits.
const SETS = [
  {
    key: 'build', label: 'Building sites', a: 'Culm, JSON over MCP', b: 'Astro 7.4.13', short: 'Astro', note: 'An agent builds four static sites from the same briefs',
    foot: 'Four static briefs, built by gpt-6.1-terra at low reasoning in Codex CLI: with Culm\'s JSON MCP tools, or by editing Astro and CSS files. Visitor timings are cold Chromium navigations. Culm was rerun with one session per brief, so a single draw can move a lot. The Astro figures, the JavaScript figures and the design scores come from an earlier trial and were not rerun. The design scores favour Astro. Cost uses cache-aware rates per 1M tokens: $1.00 fresh input, $0.05 cached read, $5.00 output.',
    rec: 'comparison/stage-10d-astro-rerun.md',
    rows: [
      ['Agent session', 'Median per site', '52.1 s', '119.8 s', 52.1, 119.8],
      ['Output tokens', 'Total for 4 sites', '9,982', '21,224', 9982, 21224],
      ['Model cost', 'Cache-aware rates, 4 sites', '$0.1111', '$0.2098', 0.1111, 0.2098],
      ['Phone paint', 'Largest contentful paint, 390×844, 4× CPU, 150 ms RTT', '210 ms', '426 ms', 210, 426],
      ['Shipped JavaScript', 'Raw bytes, median', '581 B', '0 B', 581, 0],
      ['Functional checks', 'Sites passing, desktop and phone · higher is better', '4 of 4', '4 of 4', 4, 4, true],
      ['Design score', 'Blind-judged, out of 20 · 0 wins, 2 ties, 6 losses · higher is better', '17.875', '19.375', 17.875, 19.375, true],
    ],
  },
  {
    key: 'motion', label: 'Motion sites', a: 'Culm Motion', b: 'Astro + GSAP 3.15.1', short: 'Astro + GSAP', note: 'An agent builds four scroll and motion sites from the same briefs',
    foot: 'Four scroll and motion briefs, the same model and tools as for static sites. Culm was rerun with one session per brief; the Astro + GSAP figures come from an earlier trial and were not rerun. The cost difference, 3.5%, is inside the run-to-run noise. Cost uses cache-aware rates per 1M tokens: $1.00 fresh input, $0.05 cached read, $5.00 output.',
    rec: 'comparison/stage-10d-astro-rerun.md',
    rows: [
      ['Agent session', 'Median per site', '90.9 s', '114.8 s', 90.9, 114.8],
      ['Output tokens', 'Total for 4 sites', '18,425', '22,585', 18425, 22585],
      ['Model cost', 'Cache-aware rates, 4 sites · inside the noise', '$0.1532', '$0.1588', 0.1532, 0.1588],
      ['Shipped JavaScript', 'Raw bytes, median', '7,796 B', '113,762 B', 7796, 113762],
      ['Phone paint', 'Largest contentful paint, 390×844, 4× CPU, 150 ms RTT', '214 ms', '442 ms', 214, 442],
    ],
  },
  {
    key: 'engine', label: 'Motion engine', a: 'Culm', b: 'GSAP 3.15.1 + ScrollTrigger', short: 'GSAP', note: 'Controlled scenes, the same layout on both sides',
    foot: 'Median of five cold Chromium runs per scene. native is a CSS view() opacity scroll, box a 500 px enter-view travel, panel a 900 px pinned scaleX scrub, type a 10-letter masked stagger. GSAP leads on the masked-letter sweep script on a phone.',
    rec: 'comparison/README.md',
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
  {
    key: 'read', label: 'Reading', aShort: 'Markdown', a: 'Markdown twin', b: 'The same page as HTML', short: 'HTML', note: 'A model answers questions about a built page, from either form',
    foot: 'Seven pages, five questions each, ten runs per page and form. Two models, each its own comparison, with the same settings for both forms. Both forms scored 350 of 350 for both models, so the result shows no loss from Markdown, not a gain in answers. The HTML tested is mostly inline CSS and JavaScript, which is why the token ratio is so large; it is not a typical page. Tokens are counted with o200k_base.',
    rec: 'comparison/stage-10a.md',
    rows: [
      ['Input tokens, Claude Sonnet 5.5', 'Per request: one page, five questions', '222', '4,755', 222, 4755],
      ['Input tokens, GPT-6.1-terra', 'Per request: one page, five questions', '161', '3,216', 161, 3216],
      ['Correct answers, Claude Sonnet 5.5', 'Of 350 asked · higher is better', '350', '350', 350, 350, true],
      ['Correct answers, GPT-6.1-terra', 'Of 350 asked · higher is better', '350', '350', 350, 350, true],
      ['Page tokens, 7 pages', 'The pages themselves', '404', '21,787', 404, 21787],
    ],
  },
  {
    key: 'render', label: 'Generated UI', a: 'Culm, outline format', b: 'A2UI · json-render', short: 'The other arm', note: 'A model writes a page in three formats · 6 briefs, 15 runs each, 270 runs',
    foot: 'One model, gpt-6.1-terra. By the protocol\'s own rule the defect half could not be measured (no format had a defect in the pilot), so the protocol\'s verdict is "advantage not shown"; the project owner counts the result as favourable. The 14 A2UI defects are all on one brief, because its basic catalogue has no responsive grid; json-render ties with Culm at 0. The briefs and the outline format\'s instructions were revised after an earlier comparison, so the design is not independent of it.',
    rec: 'comparison/stage-10d-render.md',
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
]
// A part's panel plays when its tab is chosen: its measures rise in quick turn and every bar slides in from its clipped track.
const cmpFill = (key, i) => 'cf' + key + i
const cmpIn = (s) => ({
  trigger: { state: 'cmp', is: s.key },
  steps: [
    { target: 'children', from: { opacity: 0, yPx: 12 }, to: { opacity: 1, yPx: 0 }, durationMs: 220, staggerMs: 30, ease: 'ease-out' },
    // A motion holds at most 16 steps, so the Culm bar of each measure slides in; the other bar rises with its measure.
    ...s.rows.map((_, r) => ({ target: { id: cmpFill(s.key, 2 * r) }, from: { xPercent: -100 }, to: { xPercent: 0 }, durationMs: 240, delayMs: r * 20, ease: 'ease-out' })),
  ],
})
const mult = (x) => (!isFinite(x) || x <= 0 ? 'ahead' : x >= 100 ? Math.round(x) + '× ahead' : x >= 10 ? x.toFixed(1) + '× ahead' : x.toFixed(2) + '× ahead')
// One measure as a small multiple: its name and who leads, the two bars on one scale, and what was measured.
const cmpRow = (set, r, n) => {
  const [label, sub, a, b, av, bv, higher] = r
  const tie = av === bv
  const aWins = !tie && (higher ? av > bv : av < bv)
  const badge = tie ? tx('p', 'Tie', T.note) : aWins ? tx('p', (set.aShort ?? 'Culm') + ' ' + mult(higher ? av / bv : bv / av), T.mult) : tx('p', set.short + ' ' + mult(higher ? bv / av : av / bv), T.strong)
  return col([hrow([tx('p', label, T.strong, { slot: { grow: 1 } }), badge], { gap: 14, width: 'fill', align: 'baseline', wrap: true }), ...barRows([[set.aShort ?? 'Culm', a, av, true], [set.short, b, bv]], false, (i) => (i ? undefined : cmpFill(set.key, 2 * n))), tx('p', sub, T.small)], { gap: 8, width: 'fill' })
}
const legend = (color, label) => hrow([box([], { width: px(14), height: px(14), bg: color }), tx('p', label, T.body)], { gap: 14, align: 'center' })

// What each project offers, as written in the core README's capability table: N native, P partial or by extension, - not a primary capability.
const CAP_HEAD = ['Capability', 'Culm', 'Astro', 'GrapesJS', 'Puck', 'A2UI', 'json-render']
const CAPS = [
  ['Static website compilation', 'NNNP-P'],
  ['Structured document authoring', 'NPNNNN'],
  ['Checked agent editing operations', 'NPPPPP'],
  ['Browser layout assessment', 'NPPP--'],
  ['Native motion engine', 'NPPP-P'],
  ['Selective hydration', 'PNPP--'],
  ['Visual drag-and-drop editor', '-PNNPP'],
  ['Generative UI', 'NPPPNN'],
  ['Cross-platform native UI', '----NN'],
  ['Design ecosystem', 'PNNNNN'],
  ['Third-party extension mechanism', 'NNNNNN'],
]
const capCell = (c) => [c === 'N' ? tx('p', 'Native', T.body) : tx('p', c === 'P' ? 'Partial' : '–', T.note)]
const capabilities = () =>
  section([
    h2('What each one is built to do.'),
    lead('From our reading of each project\'s public documentation in December 2026. Native: a central capability of the project. Partial: reached through an integration or more work of your own. –: not a primary capability. This compares architecture, not performance. Culm\'s generative UI is experimental.', 720),
    rtable(CAP_HEAD, CAPS.map(([name, v]) => [[tx('p', name, T.body)], ...[...v].map(capCell)]), { widths: [28, 12, 12, 12, 12, 12, 12] }),
  ])

export const compare = () =>
  frame([
    section([h1('Culm against the alternatives, every number'), lead('One panel for each part of Culm: building sites, motion sites, the motion engine, reading and generated UI. Each has what was measured and where it stops.', 720)]),
    col(
      [
        tabList('cmp', SETS.map((s) => [s.key, s.label])),
        ...SETS.map((s) =>
          panel('cmp', s.key, [
            row([tx('p', s.note + ' · lower is better unless a row says otherwise', T.note, { slot: { grow: 1 } }), legend(C.amber, s.a), legend(C.base, s.b)], { gap: 28, wrap: true, padding: ROWPAD, width: 'fill', align: 'center' }),
            col([grid(s.rows.map((r, n) => cmpRow(s, r, n)), 2, { width: 'fill', gap: 36 }, { tabletCols: 2, phoneCols: 1, motion: cmpIn(s) })], { padding: [24, PADX, 32, PADX], width: 'fill' }),
            col([tx('p', s.foot, T.note), link('The record', GH + '/blob/main/docs/' + s.rec, { size: 15 })], { gap: 10, padding: ROWPAD, borderTop: LINE, width: 'fill' }),
          ]),
        ),
      ],
      { width: 'fill', borderBottom: LINE },
      { id: 'cmptabs', state: [{ name: 'cmp', values: SETS.map((s) => s.key), initial: 'build' }], props: { as: 'section' } },
    ),
    capabilities(),
    section([
      h2('How to read this comparison.'),
      specs([
          ['Same assignment, different tools', 'Each builder was gpt-6.1-terra at low reasoning in Codex CLI 0.171.0 with host skills disabled. Each began with a blank home page, the same required copy and mail link, three ordered sections, system fonts and local artwork. Culm builders used the JSON MCP tools. Astro builders edited local Astro and CSS files.'],
          ['Checked in a real browser', 'Chromium verified the required visible copy, the working mail link, no horizontal scrolling, no blocked requests and no browser errors at desktop and phone width. Every site passed, and none was repaired by hand.'],
          ['Lab results, not a ranking', 'We measured Astro on 26 November 2026 and Culm, with a newer version, on 5 December 2026. In the November run Culm took 68.3 s for a static site and 71.1 s for a motion site. Visitor timings are cold Chromium navigations over local HTTP with Brotli. The phone profile used 4× CPU slowdown and 150 ms latency. Short briefs are useful evidence, not a general framework ranking.'],
      ]),
      hrow([btn('Per-brief data on GitHub', GH + '/blob/main/docs/comparison/README.md', true), link('Back to Culm', '/', { size: 15 }), link('Method and records', GH + '/tree/main/docs/comparison', { size: 15 })], { gap: 28, wrap: true, align: 'center' }),
    ]),
  ])
