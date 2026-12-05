// The site header and footer, the home page and the full comparison page.
import { C, GH, px, pct, PADX, tx, col, row, box, grid, img, link, btn, h1, h2, lead, section, frame, code, T, DOCS, LINE, PAD, ROWPAD, twoUp, half, hrow, headPair, kicker, display, h2big, modelNote } from './lib.mjs'
import { webmcpFlow, genuiFlow } from './flows.mjs'
import { featureIndex, renderStats, renderBounds, readingBounds, stats, stat, bounds } from './features.mjs'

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
const tabButton = (state, value, label) => ({
  kind: 'button',
  props: { label, tabs: 'tab' },
  on: [{ on: 'click', do: { set: state, to: value } }],
  style: { base: { bg: C.inset, color: C.mute, radius: 0, padding: 16 }, when: [{ state, is: value, decl: { bg: C.bg, color: C.text } }] },
})
const tabList = (state, tabs) => hrow(tabs.map(([v, l]) => tabButton(state, v, l)), { width: 'fill', bg: C.inset, wrap: true, borderBottom: LINE, padding: [0, PADX, 0, PADX] }, { props: { tabs: 'list' } })
const panel = (state, value, children, base = {}) => col(children, { hidden: true, width: 'fill', ...base }, { props: { tabs: 'panel' }, when: [{ state, is: value, decl: { hidden: false } }] })
const track = (share, strong, h) => box([box([], { width: pct(Math.max(share, 0.6)), height: px(h), bg: strong ? C.amber : C.base })], { bg: C.inset, height: px(h) }, { slot: { grow: 1 } })


// ---------------------------------------------------------------- home page
/** One of the two doors under the hero: a feature name set big, what it does, where it stops. */
const door = (name, what, edge, to, first) =>
  col(
    [tx('h2', name, { size: 72, weight: 800, lineHeight: 0.95, letterSpacing: -0.04, fluidSize: { min: 44, max: 72 } }), tx('p', what, T.big, { phone: { size: 22 } }), tx('p', edge, T.small), link('How it works', to, { size: 15, weight: 700, color: C.amber })],
    { padding: PAD, gap: 20, justify: 'start', align: 'start', ...(first ? {} : { borderLeft: LINE }) },
    { slot: { grow: 1, basis: pct(50) }, tablet: first ? {} : { borderLeft: { width: 0, color: C.line }, borderTop: LINE } },
  )

export const home = () =>
  frame([
    // hero
    section(
      [
        kicker('Open source · MIT · Node.js 22.18+ · not on npm yet'),
        display([{ text: 'The modern JS framework for the AI era' }, { text: '.', style: { color: C.amber } }]),
        twoUp(
          half([lead('Your agent edits one JSON document. Culm checks every change and compiles static HTML and CSS. No runtime, no hydration.', 560)]),
          half([hrow([btn('Get started', DOCS, true), link('Read the docs', DOCS, { size: 15 })], { gap: 28, wrap: true, align: 'center' }), code('$ git clone https://github.com/Culmjs/core\n$ cd core && npm ci && npm run pack:all')], { gap: 20 }),
          { gap: 40 },
        ),
      ],
      { gap: 40, padding: [104, PADX, 88, PADX] },
    ),

    // the two doors
    row(
      [
        door('WebMCP', 'Declare your forms and buttons as tools a visiting agent can call.', 'Experimental · proved in Chromium with the testing flag only', '/webmcp', true),
        door('Generative UI', 'Let your product\'s model stream a page that is checked line by line.', 'Every applied line leaves a valid surface', '/generative-ui', false),
      ],
      { width: 'fill', align: 'stretch', borderBottom: LINE },
      { tablet: { direction: 'column' } },
    ),

    // WebMCP flow
    section([
      kicker('WebMCP · experimental'),
      h2big('Your forms and buttons, as tools.'),
      lead('A site declares which forms, live loads, clicks and island acts are tools. A person turns them on, and in a browser that has document.modelContext the page registers the ones a visitor can see.', 760),
      webmcpFlow(),
      bounds('Where this is proved, and where not', 'Proved only in Chromium launched with the WebMCP testing flag (HeadlessChrome 156). No trial token has been tried. Safari and Firefox were not run. It needs the @culmjs/webmcp plug-in and a person\'s culm agents on. A browser without document.modelContext gets an ordinary page, and nothing measures whether the tools help a visiting agent.'),
      modelNote(),
      hrow([btn('WebMCP, step by step', '/webmcp', true), link('Declared tools in the docs', DOCS + '/actions', { size: 15 })], { gap: 28, wrap: true, align: 'center' }),
    ]),

    // Generative UI flow
    section([
      kicker('Generative UI'),
      h2big('A page a model writes, checked line by line.'),
      lead('Your product calls its model and passes the text on. Culm applies each line on its own, refuses a bad one with its reason, and the stream goes on. The mount draws the patch and reports what the person does.', 760),
      genuiFlow(),
      renderStats(),
      renderBounds(),
      hrow([btn('Generative UI, step by step', '/generative-ui', true), link('The record', GH + '/blob/main/docs/comparison/stage-10d-render.md', { size: 15 })], { gap: 28, wrap: true, align: 'center' }),
    ]),

    // the idea
    section([
      kicker('The idea in three sentences'),
      col(
        [
          ['1', 'A site is one versioned JSON document.'],
          ['2', 'People and agents change the document, never page code.'],
          ['3', 'Culm checks the document and compiles it to static HTML and CSS, and it compiles nothing from a document that has problems.'],
        ].map(([n, t]) =>
          row([tx('p', n, { ...T.key, width: px(96) }), tx('p', t, T.big, { slot: { grow: 1 }, phone: { size: 22 } })], { gap: 14, padding: [28, 0, 28, 0], borderTop: LINE, width: 'fill', align: 'baseline' }),
        ),
        { width: 'fill' },
      ),
    ]),

    featureIndex(),

    // measured
    section([
      headPair('Measured, with dates.', 'Each figure names its trial and its date. The comparison page has every row, the method, and the rows where the other side leads.'),
      stats([
        stat('404', 'Tokens for seven pages as Markdown twins, against 21,787 as HTML', 'Reading · two models · 2026-12-05'),
        stat('214 ms', 'Phone paint against 426 ms for Astro 7.4.13', 'Static trial · 2026-11-26 · Culm rerun 2026-12-05: 210 ms'),
        stat('8,768 B', 'JavaScript on a motion site against 113,762 B for Astro + GSAP 3.15.1', 'Motion trial · median · 2026-11-26 · Culm rerun 2026-12-05: 7,796 B'),
      ]),
      readingBounds(),
      bounds('Against Astro, 2026-11-26 · and where Astro leads', 'Four briefs per arm, built by gpt-6.1-terra at low reasoning and measured in headless Chromium; Astro was not rerun on 2026-12-05. The trial\'s design scores favour Astro: Culm 17.875, Astro 19.375, out of 20 (not rerun). These are lab results on short briefs, not a framework ranking.'),
      hrow([btn('See the full comparison', '/compare', true), link('Reading record', GH + '/blob/main/docs/comparison/stage-10a.md', { size: 15 }), link('Method and records', GH + '/tree/main/docs/comparison', { size: 15 })], { gap: 28, wrap: true, align: 'center' }),
    ]),

    // start
    twoUp(
      col([h2('Start a site.'), lead('init writes a blank one-page site. dev previews it and reloads on save. Until the packages are on npm, you build them from a checkout.'), hrow([btn('Quick start', DOCS, true), link('Source on GitHub', GH, { size: 15 })], { gap: 28, wrap: true, align: 'center' })], { padding: PAD, gap: 28, justify: 'center', align: 'start' }, { slot: { grow: 1, basis: pct(50) } }),
      half([col([code('$ node packages/tools/bin/culm.js init my-site --from .pack\n$ cd my-site && npm install\n$ npx culm dev')], { padding: PAD, justify: 'center', align: 'start', gap: 28 }, { slot: { grow: 1 } })], { borderLeft: LINE, bg: C.inset }, { phone: { borderLeft: { width: 0, color: C.line } } }),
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
