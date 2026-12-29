// One page per large feature: /agents, /webmcp, /generative-ui, /reading, /motion, /trust.
// Every statement is from a behaviour reference in core/docs; every number names its record and its date.
import { SCRIPT_BYTES, tabList, panel, toLink, bars, multiples, C, MONO, GH, px, pct, PADX, tx, col, row, box, grid, link, btn, h2, lead, section, frame, code, T, DOCS, REC, LINE, PAD, ROWPAD, twoUp, half, padded, headPair, paneLabel, hrow, kicker, spec, specs, display, h2big, modelNote, NOLEFT } from './lib.mjs'
import { authoringFlow, webmcpFlow, genuiFlow, readingFlow, hostingFlow } from './flows.mjs'

// ---------------------------------------------------------------- shared parts
/**
 * Every feature as concrete facts (a count, a limit, a file or a command), one tab per area. Each fact is a big value and a short label.
 * Shown on the home page and at the foot of every feature page. Every fact is from a behaviour reference in core/docs.
 */
export const FACTS = [
  ['authoring', 'Authoring', '/agents', 'An agent edits the site over MCP, and every write is checked before it is saved.', [['6', 'MCP tools: describe, write, find, measure, render, build'], ['32', 'edits in one write, saved whole or not at all'], ['31', 'checks of the rendered layout at 1280, 834 and 390 px, light and dark'], ['11 to 96 px', 'a text range the site enforces; a broken rule saves nothing'], ['required', 'content cannot be removed, hidden or emptied'], ['restore', 'any revision as a new one, and diff two'], ['--full', 'imports HTML and CSS, literal JSX or JSONC']]],
  ['document', 'The document', '/agents', 'One JSON document, compiled to static HTML and CSS, the same bytes every time.', [['layers', 'for tablet, phone, dark mode, hover, focus and declared states on every node'], ['rows', 'checked against declared fields before anything compiles'], ['live data', 'lists, saving forms and sign-in, in the visitor\'s browser'], ['16,000 B', 'of CSS a page by default, 2,000 elements, 12 levels']]],
  ['hosting', 'Hosting the MCP server', '/agents', 'Serve Culm\'s MCP server over your own transport and sign-in, with its guards.', [['401', 'before any tool runs, with your own sign-in'], ['7', 'rules refused for every remote caller'], ['agents', 'no remote caller can turn tools on']]],
  ['webmcp', 'WebMCP', '/webmcp', 'Forms, loads, clicks and island acts declared as tools for a visiting agent. Experimental.', [['6', 'origins: live form, static form, live load, click, layer, island act'], ['culm agents on', 'a person, typing the site\'s name'], ['3,000 B', 'ceiling of the tool script'], ['experimental', 'Chromium with the testing flag only']]],
  ['genui', 'Generative UI', '/generative-ui', 'A product\'s model streams a page, and each line is checked before it reaches the screen.', [['500', 'lines a stream; a refused line changes nothing and the stream goes on'], ['6,000', 'characters of surface description for the model'], ['1', 'tool, culm_surface_event, all an MCP Apps view calls']]],
  ['reading', 'Reading', '/reading', 'A reader with no browser fetches Markdown, not HTML.', [['index.html.md', 'a Markdown twin beside every page'], ['llms.txt', 'one link per page'], ['features.llms', 'one setting, on for new projects']]],
  ['motion', 'Motion and graphics', '/motion', 'Motion is a field on the node; GPU regions and graphics are opt-in nodes too.', [['6', 'triggers: load, enter-view, hover, press, scroll, pointer-x'], ['304 B', 'of script for a native scroll effect'], ['4,096 B', 'of checked GLSL a shader'], ['512 B', 'at most for a WebAssembly field, no imports'], ['PNG, WebP, SVG', 'from any node, with render']]],
  ['trust', 'Trust', '/trust', 'Safe output by construction, and the limits written down beside it.', [['1', 'writer and one escape for every byte of HTML'], ['1', 'policy: scripts allowed by hash only'], ['3', 'kinds of island: declarative, in-page, framed'], ['culm approve', 'a person types the package name; the lock file holds it']]],
]
// A panel plays when its tab is chosen: the facts rise in quick turn (a motion triggered by the tab state).
const factsIn = (key) => ({ trigger: { state: 'area', is: key }, steps: [{ target: 'children', from: { opacity: 0, yPx: 12 }, to: { opacity: 1, yPx: 0 }, durationMs: 250, staggerMs: 30, ease: 'ease-out' }] })
const factPanel = ([key, , to, line, facts]) =>
  panel('area', key, [
    tx('p', line, T.big, { phone: { size: 22 } }),
    row(facts.map(([value, label]) => col([tx('p', value, T.factBig), tx('p', label, T.factLabel)], { gap: 6 })), { gap: 40, wrap: true, width: 'fill', align: 'start' }, { phone: { gap: 24 }, motion: factsIn(key) }),
    btn('Open the page', to),
  ], { gap: 28 })
export const featureIndex = (title = 'Every feature, in facts.', text = 'A count, a limit, a file or a command for each area. Choose an area.') =>
  section([
    headPair(title, text),
    col([tabList('area', FACTS.map(([k, name]) => [k, name])), col(FACTS.map(factPanel), { padding: [32, PADX, 36, PADX], width: 'fill' })], { border: LINE, width: 'fill' }, { state: [{ name: 'area', values: FACTS.map(([k]) => k), initial: 'authoring' }] }),
  ])

/** The foot of a feature page: every other page, one button each. The full facts are on the home page. */
const PAGES = [['Authoring', '/agents'], ['WebMCP', '/webmcp'], ['Generative UI', '/generative-ui'], ['Reading', '/reading'], ['Motion and graphics', '/motion'], ['Trust', '/trust'], ['Every number', '/compare'], ['Every feature, in facts', '/']]
const moreFeatures = () => section([kicker('The rest of Culm'), hrow(PAGES.map(([l, to]) => btn(l, to)), { gap: 12, wrap: true, align: 'center' })], { gap: 20 })

/** The head of a feature page: a number, a display heading and a lead. */
const pageHead = (num, name, title, text, more = []) =>
  section([kicker(num + ' / ' + name), display(title), lead(text, 760), ...more], { gap: 32, padding: [96, PADX, 80, PADX] })

/** A titled band holding a flow diagram. */
const flowBand = (title, text, diagram, more = []) => section([headPair(title, text), diagram, ...more])

/** A big figure, its unit and its record. */
export const stat = (value, label, sub, strong = true) => col([tx('p', value, strong ? T.stat : T.statMute), tx('p', label, T.strong), sub ? tx('p', sub, T.small) : null], { gap: 6 })
export const stats = (cells) => row(cells, { gap: 48, wrap: true, width: 'fill', align: 'start' }, { phone: { direction: 'column', gap: 28 } })

/** A line of facts that bound a claim, set apart and never hidden. */
export const bounds = (title, text) => col([tx('p', title, T.key), tx('p', text, T.body)], { gap: 8, padding: [24, 24, 24, 24], border: LINE, bg: C.inset, width: 'fill' })

const subhead = (title, text) => headPair(title, text)
const docLinks = (links) => hrow(links.map(([l, to], i) => (i === 0 ? btn(l, to, true) : link(l, to, { size: 15 }))), { gap: 28, wrap: true, align: 'center' })

// ---------------------------------------------------------------- /agents
const S = (t) => ({ text: t, style: { color: C.amber } })
const NB = ' '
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
const shot = (file, alt, name, sub) =>
  half([{ kind: 'image', props: { assetId: file, alt, fit: 'cover' }, style: { base: { width: 'fill', aspect: 1.6, border: LINE } } }, hrow([tx('p', name, T.strong), tx('p', sub, T.small)], { justify: 'between', gap: 14, wrap: true, width: 'fill', align: 'baseline' })], { gap: 14 })

export const agents = () =>
  frame([
    pageHead('01', 'Authoring', 'Your agent edits one JSON document.', 'A site is one versioned JSON document. People and agents change the document, never page code. Culm checks the document and compiles it to static HTML and CSS, and it compiles nothing from a document that has problems.', [docLinks([['MCP reference', DOCS + '/mcp-server'], ['Overview', DOCS + '/overview']])]),
    flowBand('From a write call to a static file.', 'An agent in your agent host calls Culm\'s MCP server. Every write is checked against the whole document before it is saved, so what reaches dist/ has already passed.', authoringFlow(), [modelNote()]),

    // the six tools
    twoUp(
      padded([h2('Six tools. No accounts.'), lead('Register one stdio server in your agent host. It runs from your site folder and signs no one in. culm mcp --full adds the low-level operations and import.'), code('command   <site>/node_modules/.bin/culm\narguments ["mcp"]\ndirectory <site>')]),
      half(
        [
          spec('describe', 'Get the revision, the pages and the authoring guide.'),
          spec('write', 'Apply up to 32 ordered JSON edits: insert, update, move, remove, theme and pages.'),
          spec('find', 'List sections or look up the node to change.'),
          spec('measure', 'Check the rendered layout in Chromium, including at phone width.'),
          spec('render', 'Export a node or section as a checked PNG, WebP or SVG.'),
          spec('build', 'Export the checked site.'),
        ],
        { borderLeft: LINE, justify: 'center', padding: [40, PADX, 40, PADX] },
        { phone: NOLEFT },
      ),
      { borderBottom: LINE },
    ),

    // demo: write → html → refusal
    col(
      [
        col([h2big('JSON in. HTML out.'), lead('One write call appends a section. Culm validates it against the document, then the compiler turns it into markup and CSS.')], { padding: PAD, gap: 24 }),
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
        row([tx('p', 'refused', { ...T.key, width: px(150) }), tx('p', [{ text: 'POLICY_VIOLATION · rule textRange · allowed 11 to 96. ', style: { weight: 700 } }, { text: 'What the agent gets back if the site caps text size. A write that breaks a rule saves nothing.', style: { color: C.mute } }], T.body, { slot: { grow: 1 } })], { gap: 14, padding: ROWPAD, borderTop: LINE, width: 'fill', align: 'baseline' }),
      ],
      { width: 'fill', borderBottom: LINE },
      { props: { as: 'section' } },
    ),

    section([
      subhead('Checked before it is saved.', 'A field Culm does not know is refused, never dropped. A problem has a stable code, a message, and where they apply a node, a path and the allowed values.'),
      specs([
        ['Required content', 'A node marked required cannot be removed, hidden or emptied. Forms and fields are required unless marked otherwise. Taking one out is a decision: change the mark first.'],
        ['Text range', 'A site-wide range of text sizes, with a larger one for display headings. A size outside it is refused with POLICY_VIOLATION, rule textRange.'],
        ['31 checks', 'Measure runs 31 checks on the rendered page at 1280, 834 and 390 wide, light and dark, in each text direction: overflow, overlap, contrast, tap targets, sideways scroll and design findings, each with a fix.'],
        ['Whole batches', 'A batch is saved whole or not at all, and a request key applies once.'],
        ['Budgets', 'A page may use 16,000 bytes of CSS, 2,000 elements and 12 levels of nesting. This site is held to them.'],
      ]),
    ]),

    section([
      subhead('What the document holds.', 'Everything a static site would bolt on is part of the document, and is checked like the rest.'),
      specs([
          ['Layers', 'Style layers on every node for tablet, phone, dark mode, hover, pressed and focus, and for declared states that triggers change.'],
          ['Data', 'List nodes filter, sort, group and nest over rows you pass in. Rows are checked against declared fields before anything compiles.'],
          ['Live data', 'A page can read a web service in the visitor\'s browser: a list, a form that saves, a sign-in. Opt-in, loaded only on a page that has a live node.'],
          ['History', 'Every change is a revision. diffSites compares two; restore commits an old one as a new revision, and the history is kept.'],
          ['Import', 'In full mode, write imports HTML and CSS, literal JSX or JSONC into editable nodes. Unsupported elements and selectors are reported.'],
          ['Graphics', 'Charts, diagrams, contours and stamps are shape nodes. render exports a node as a checked PNG, WebP or SVG.'],]),
    ]),

    section([
      subhead('Built by an agent in the trial.', 'Four briefs, each from a blank home page with a four-minute limit, built by gpt-6.1-terra with Culm over MCP. Every site passed the functional checks and none was repaired by hand.'),
      twoUp(shot('low-tide.webp', 'Low Tide, a field notebook site with marine-blue tide contours, built with Culm', 'Low Tide', 'Shoreline field station'), shot('relay-fm.webp', 'Relay FM, a gig-poster radio schedule with a waveform and lime timetable, built with Culm', 'Relay FM', 'Late-night radio station'), { gap: 40 }),
      twoUp(shot('hem-club.webp', 'Hem Club, a printed repair ticket with a serrated stamp and serif menu, built with Culm', 'Hem Club', 'Clothing repair cooperative'), shot('kiln-index.webp', 'Kiln Index, a ceramics catalogue with three mineral swatches on warm paper, built with Culm', 'Kiln Index', 'Architectural ceramics studio'), { gap: 40 }),
    ]),

    flowBand('Serve the MCP server from your product.', 'Over your own transport and your own sign-in, by one recipe. culm mcp itself listens only on standard input and output and on 127.0.0.1.', hostingFlow(), [
      bounds('Not in Culm', 'Identity, accounts, audit of who called, and the transport. A remote caller can still reach add_package (it cannot approve one), fetching fonts, icons and images, build, measure and render.'),
      docLinks([['Hosting recipe', DOCS + '/hosting-mcp'], ['The exit test', REC + 'stage-10b-exit.md']]),
    ]),
    moreFeatures(),
  ])

// ---------------------------------------------------------------- /webmcp
export const webmcp = () =>
  frame([
    pageHead('02', 'WebMCP · experimental', 'Your forms and buttons, as tools.', 'A site says which of its forms, live loads, clicks and island acts are tools. When a person turns tools on and the @culmjs/webmcp plug-in is listed, the build adds a script that registers them with the browser.', [
      bounds('Where this is proved, and where not', 'Experimental. Proved only in Chromium launched with the WebMCP testing flag (HeadlessChrome 156). No trial token has been tried. Safari and Firefox were not run. A browser without document.modelContext gets an ordinary page, and nothing measures whether the tools help a visiting agent.'),
    ]),
    flowBand('From a declaration to a call.', 'Two agents take part: one that authors the site, and one that visits it. A person stands between them, and turns the tools on.', webmcpFlow(), [modelNote()]),
    section([
      subhead('Declare it on the node.', 'A declaration is data in the site document. Without tools on and a listed plug-in, every built page is byte-identical with and without it.'),
      twoUp(
        half([code('{ "kind": "form", "id": "booking",\n  "tool": {\n    "name": "book_table",\n    "description": "Book a table for tonight",\n    "confirm": "visitor" } }')], { justify: 'center' }),
        half([specs([
          ['name', '1 to 128 characters: letters, digits, _, - and the full stop. Unique on the page.'],
          ['description', 'Plain text, not empty, with no < and no >.'],
          ['confirm', 'Optional, for a form only. "visitor" fills the form and waits for the person.'],
        ])]),
        { gap: 40 },
      ),
    ]),
    section([
      subhead('What can carry a tool.', 'Exactly one origin. Each field becomes a parameter, described by its description, label or placeholder.'),
      specs([
        ['Live form', 'One parameter per visible field its request sends.', ['send']],
        ['Static form', 'One per visible field, by the name it posts under.', ['send']],
        ['Live load', 'A node loaded by one firing node. Class read when it only reads, otherwise send.', ['read', 'send']],
        ['Click', 'A trigger that sets, toggles, steps or scrolls, or opens or closes a layer. No parameters.', ['page']],
        ['Island act', 'An act an in-page island declares, with its declared inputs.'],
        ['Refused', 'A tool on or inside a form with a password field. A declaration inside a repeating node, or hidden on every layout.'],
      ]),
    ]),
    section([
      subhead('What a call gives back.', 'The script does what the visitor\'s press does, so a live request is the one the page declares, made as the visitor.'),
      specs([
        ['Click', '{ "state": … }, the new value of the state it changes, or {}.'],
        ['Live form', 'Sets the fields, checks validity, calls requestSubmit(). Returns { "state": … }: ready, empty or error.'],
        ['Static form', 'The same, then the page navigates: no result.'],
        ['Form that waits', 'Sets the fields and focuses the submit button. Sends nothing. Returns { "pending": "visitor" }.'],
        ['Island act', 'Whatever the island replies, copied through JSON.'],
        ['Refusal', '{ "ok": false, "reason": … }: invalid (nothing is sent), not-started, not-ready, or timeout after 10 seconds.'],
      ]),
    ]),
    section([
      subhead('A person turns them on.', 'Declaring a tool is open to an agent. Turning tools on is the one guarded change.'),
      specs([
        ['culm agents on', 'Prints every declared tool and a count, then asks for the site\'s name, typed. Without a terminal it changes nothing.'],
        ['culm check', 'Lists each page\'s tools: name, class, whether it waits for the visitor, description.'],
        ['culm mcp', 'Refuses an agent that turns tools on, unless the project\'s culm.json allows it with the literal true.'],
        ['Remote caller', 'A hosted server never reads that setting: a remote caller can never turn tools on.'],
      ]),
      bounds('Not prevented', 'Once tools are on, an agent can declare a send tool that submits without the visitor; culm check shows whether each one waits. An agent with a shell or with file access can turn tools on without the command. A send tool on a source that sends cookies acts with the visitor\'s session. There is no limit on tools per page or on description length.'),
      docLinks([['Declared tools', DOCS + '/actions'], ['The plug-in', DOCS + '/webmcp-package'], ['What is not prevented', DOCS + '/actions-what-is-not-prevented']]),
    ]),
    moreFeatures(),
  ])

// ---------------------------------------------------------------- /generative-ui
const OUTLINE = '# Contact us\nWe answer within two days.\nform.f !contact="Send a message"\n field key=email name=email input=email required Email\n button Send\ncolumn.card | color=brand\n ## Team\n button link={"url":"/pricing"} See plans\n=n2 Write to us'

export const renderStats = () =>
  multiples([
    bars('Code tokens per page', 'Mean of 90 runs per format · lower is better', [['Culm', '72.4', 72.4, true], ['A2UI', '241.6', 241.6], ['json-render', '614.2', 614.2]], true),
    bars('Cost per page', 'Mean of 90 runs per format', [['Culm', '$0.00046', 0.00046, true], ['A2UI', '$0.00168', 0.00168], ['json-render', '$0.00350', 0.0035]], true),
    bars('Pages with a defect, of 90', 'All 14 A2UI defects are on one brief · json-render equal to Culm', [['Culm', '0', 0, true], ['A2UI', '14', 14], ['json-render', '0', 0]]),
    bars('Renderer size, Brotli', 'What the product ships to draw', [['Culm', '4,315 B', 4315, true], ['A2UI', '233,049 B', 233049], ['json-render', '242,238 B', 242238]], true),
  ])
export const renderBounds = () =>
  bounds(
    'Render comparison · 270 runs · gpt-6.1-terra',
    'Six briefs, 15 runs each per format. Pages with a defect: Culm 0 of 90, A2UI 14 of 90, all 14 on one brief because its basic catalogue has no responsive grid, and json-render 0 of 90, equal to Culm. By the protocol\'s own rule the verdict is "advantage not shown": no arm had a defect in the pilot, so the defect half could not be measured. The project owner counts the result as favourable, a ruling made after the results were known. One model; the outline format was revised after an earlier comparison.',
  )

export const generativeUi = () =>
  frame([
    pageHead('03', 'Generative UI', 'A page a model writes, checked line by line.', 'A product\'s model writes surface operations one line at a time. The surface checks each line as it arrives, applies it or refuses it with a reason, and gives back a patch for the product\'s page. Every applied line leaves a valid surface.'),
    flowBand('From a model\'s line to a person\'s press.', 'The product owns the model call and the page. Culm owns the check, the patch and the mount.', genuiFlow(), [modelNote()]),
    section([
      subhead('Fewer code tokens for the same page.', 'A model wrote the same six briefs in three formats. Culm\'s outline spelling took the fewest code tokens. Read the conditions with the figures.'),
      renderStats(),
      renderBounds(),
      docLinks([['The record', REC + 'comparison/stage-10d-render.md'], ['Full comparison', '/compare']]),
    ]),
    section([
      subhead('One op per line. Or an outline.', 'JSON lines by default. The outline spelling reads an indented outline, one line per node, and turns it into the same nine operations, through the same checks.'),
      twoUp(half([paneLabel('outline spelling'), code(OUTLINE)], {}), half([specs([
        ['A line', 'One operation as a JSON object, applied alone as a batch of one. A chunk may end anywhere.'],
        ['A refusal', 'The code, the path and the node id. The line changes nothing; the stream goes on.'],
        ['Ceilings', '500 lines a stream, 1,000,000 characters a line, and the profile\'s elements and depth.'],
        ['Same in, same out', 'The same lines into surfaces with the same id give the same patches.'],
      ])]), { gap: 40 }),
    ]),
    section([
      subhead('Or draw it inside an MCP Apps host.', '@culmjs/surface/mcp-apps serves a surface as a view under MCP Apps (SEP-1865, 2026-01-26). The view draws patches and reports what the person does, and nothing else.'),
      specs([
        ['Does', 'Draws the patch in each tool result. Every press, submit and link leaves as one app-only tool call, culm_surface_event. The product\'s server checks every value.'],
        ['Does not', 'No live streaming from the host\'s model, no partial input, no theme or display mode, no recovery from a missed patch: the product sends full state with every result.'],
        ['Forms', 'A submit reaches the product only if the host grants allow-forms to the view frame and the sandbox proxy frame.'],
        ['Tested', 'Against the AppBridge of the MCP Apps SDK in Chromium. The automated test names no real host.'],
      ]),
      docLinks([['Generative UI', DOCS + '/generative-ui'], ['MCP Apps view', DOCS + '/generative-ui-mcp-apps-view'], ['Surfaces', DOCS + '/surfaces']]),
    ]),
    moreFeatures(),
  ])

// ---------------------------------------------------------------- /reading
export const readingStats = () =>
  multiples([
    bars('Tokens for seven pages', 'o200k_base · lower is better', [['Markdown', '404', 404, true], ['HTML', '21,787', 21787]]),
    bars('Correct answers, of 350', 'Each model, from either form', [['Markdown', '350', 350, true], ['HTML', '350', 350]]),
    bars('Input per request, Claude Sonnet 5.5', 'One page and five questions', [['Markdown', '222', 222, true], ['HTML', '4,755', 4755]]),
    bars('Input per request, GPT-6.1-terra', 'One page and five questions', [['Markdown', '161', 161, true], ['HTML', '3,216', 3216]]),
  ])
export const readingBounds = () =>
  bounds('Reading comparison · two models', 'Seven pages, five questions each, 10 runs per page and form. Per request, input fell from 4,755 to 222 tokens on Claude Sonnet 5.5 and from 3,216 to 161 on GPT-6.1-terra. Both forms scored 350 of 350, so this shows no loss from Markdown, not a gain in answers. The HTML in the test is mostly inline CSS and script, so the ratio is not a typical page\'s. It holds for these two models only.')

export const reading = () =>
  frame([
    pageHead('04', 'Reading', 'Every page, also as Markdown.', 'With one setting the build writes a plain Markdown twin beside each page and one llms.txt that lists them. A reader that runs no browser reads the twin, not the HTML.'),
    section([readingStats(), readingBounds(), docLinks([['The record', REC + 'comparison/stage-10a.md'], ['Full comparison', '/compare']])]),
    flowBand('From the build to a reader.', 'Twins are files like any other: no server code, nothing to run.', readingFlow(), [modelNote()]),
    section([
      subhead('One setting.', 'New projects have it on. Existing projects stay off, and with it off the build is byte-equal to a build before the setting existed. With it on, the build adds files and changes none. This site has it on.'),
      twoUp(half([paneLabel('culm.json'), code('{ "features": { "llms": true } }')]), half([paneLabel('llms.txt'), code('# Culm\n\n## Pages\n\n- [Culm · The modern JS framework …](/index.html.md)\n- [Authoring with an agent · Culm](/agents/index.html.md)')]), { gap: 40 }),
    ]),
    section([
      subhead('What a twin leaves out.', 'A twin is the page\'s text and structure: headings, paragraphs, lists, tables, links, and the text of buttons and labels.'),
      specs([
        ['Live content', 'Written as one line naming its source, with no rows.'],
        ['Hidden nodes', 'A node hidden on every layout. One hidden on the phone only is kept.'],
        ['Styling', 'No colour, size, spacing or layout.'],
        ['Images', 'Written as their alt text.'],
        ['Mail addresses', 'Not written, as on the page.'],
        ['Text stays text', 'Author text goes through its own Markdown escape, so a page\'s words cannot become a link, a heading or HTML in the twin.'],
      ]),
      docLinks([['Reading', DOCS + '/reading']]),
    ]),
    moreFeatures(),
  ])

// ---------------------------------------------------------------- /motion
// Scroll-linked and self-targeted, so Culm compiles it to a native CSS view() timeline: no motion script for it.
const drift = { trigger: 'scroll', steps: [{ target: 'self', from: { xPercent: -3, opacity: 0.6 }, to: { xPercent: 3, opacity: 1 }, durationMs: 600 }] }
export const motion = () =>
  frame([
    pageHead('05', 'Motion, GPU, graphics', 'Motion is a field on the node.', 'Entrances, scroll tracks, pins, split text and pointer effects are checked steps on the node. CSS-only effects ship no timeline script, and every page still reads with JavaScript off and with reduced motion on.'),
    section([
      subhead('A native scroll effect, in bytes.', 'The motion engine against GSAP 3.15.1 and ScrollTrigger on controlled scenes, median of five cold Chromium runs.'),
      bars('Script for a native scroll effect', 'Raw bytes · a view() opacity scroll', [['Culm', '304 B', 304, true], ['GSAP 3.15.1', '118,275 B', 118275]]),
      bounds('Where GSAP leads', 'On the masked-letter scene, the phone sweep script took 20.62 ms in Culm against 6.34 ms in GSAP. Every row, including that one, is on the comparison page.'),
      docLinks([['Motion engine rows', '/compare'], ['Motion records', GH + '/tree/main/docs/motion']]),
    ]),
    section([
      subhead('Triggers and steps.', 'A motion is a trigger and either a registered effect or checked steps with matching from and to values.'),
      specs([
        ['Triggers', 'load, enter-view, hover, press, scroll and pointer-x.'],
        ['Targets', 'The node, its children, or its text split into lines, words or letters, with an optional mask. A stroked path can draw.'],
        ['Pins', 'A scroll track can pin a container for up to 4,000 px and seek in either direction.'],
        ['Tiers', 'Native CSS where the browser can do it; a small host script, held to its byte ceiling, where it cannot.'],
        ['Fallbacks', 'A page is built to read with JavaScript off and with reduced motion on. The trial gate checked both.'],
      ], true),
    ], {}, {}),
    section([
      subhead('GPU and WebAssembly, opt in.', 'Shader regions and a bounded WebAssembly field run in a worker, under a generated strict Content Security Policy, and fall back to a static poster.'),
      specs([
        ['Opt in', '"features": { "gpu": true } in culm.json. A site without it keeps identical HTML, scripts and build identity.'],
        ['Custom GLSL', 'A static checker: read-only inputs, 4,096 bytes of source, 64 loop passes, 16 texture reads and an operation budget per pixel.'],
        ['WebAssembly', 'One fixed page of memory and no imports, at most 512 bytes. A failing region falls back to its poster while the others paint.'],
        ['Policy', '\'wasm-unsafe-eval\' only on a page that runs a WebAssembly region. The GPU host loads lazily and is skipped under reduced motion or Save-Data.'],
        ['Flash limits', 'A last-pass limiter bounds how fast light can change, and slow frames lower the scale.'],
      ], true),
      docLinks([['GPU', DOCS + '/gpu']]),
    ]),
    section([
      subhead('Graphics are nodes.', 'Charts, diagrams, contours and stamps are shape nodes, drawn as SVG from data in the document. The diagram below is one.'),
      tx('p', 'Native CSS first: the diagram drifts as you scroll on a CSS view() timeline, with no motion script. This page ships ' + SCRIPT_BYTES['/motion'] + ' bytes of inline script in this build, Culm\'s base script alone. With reduced motion on, or in a browser without scroll timelines, it stands still.', T.small),
      {
        kind: 'shape',
        props: {
          label: 'Diagram: an agent writes JSON, Culm checks it, the compiler writes HTML and CSS, and the build adds a Markdown twin.',
          geometry: { type: 'diagram', dir: 'LR', nodes: [{ id: 'agent', label: 'Agent', sub: 'write', fill: 'brand' }, { id: 'check', label: 'Check', sub: 'the document' }, { id: 'compile', label: 'Compile', sub: 'HTML and CSS' }, { id: 'twin', label: 'Twin', sub: 'index.html.md' }], edges: [['agent', 'check', 'ops'], ['check', 'compile', 'valid'], ['compile', 'twin']] },
        },
        style: { base: { width: 'fill', aspect: 3.4 } },
        hide: { phone: true },
        motion: drift,
      },
      specs([
        ['Shapes', 'chart (bar, line, area, donut, spark), diagram, contours, stamp, wave, curve, arc, and marks up to 256.'],
        ['Export', 'render writes any node or section as a checked PNG, WebP or SVG, at og, square or poster size.'],
      ], true),
    ]),
    moreFeatures(),
  ])

// ---------------------------------------------------------------- /trust
export const trust = () =>
  frame([
    pageHead('06', 'Safe output and trust', 'Safe by default. Plain about the rest.', 'What the code holds is backed by tests. What it does not do is written down beside it, in the same place.'),
    section([
      subhead('Output.', 'The same document, rows and options compile to the same bytes.'),
      specs([
        ['One writer', 'Every byte of HTML goes through one writer with one escape function. A text, an attribute, a title or a row cannot open a tag.'],
        ['Addresses', 'Limited to http, https, mailto, in-page anchors and in-site paths. Anything else writes no href or src.'],
        ['CSS values', 'Every value from the document that reaches CSS is checked first as a keyword, a number or a colour.'],
        ['No network', 'build and dev make no network request. The dev server binds 127.0.0.1 only.'],
      ]),
    ]),
    section([
      subhead('One site policy.', 'Every built site carries one Content Security Policy, written by the compiler. It starts from nothing allowed.'),
      specs([
        ['Scripts', 'Only the hashes of the scripts the site runs. No unsafe-inline, no strict-dynamic. Each _culm/ file carries a matching integrity. This site also allows one host, www.googletagmanager.com, for Google Analytics; nothing is loaded from it until you accept.'],
        ['Requests', 'On a host that sends the header, resources, script requests and form posts go only to origins the site declares.'],
      ]),
      bounds('What it does not do', 'It does not restrict navigation: no policy a browser supports does. On a host that cannot send headers it is only a meta tag, without frame-ancestors.'),
      docLinks([['Site policy', DOCS + '/policy']]),
    ]),
    section([
      subhead('Islands, by trust.', 'An island is a piece of a page that JavaScript draws once the page has loaded. A page with no island is the static file it always was.'),
      specs([
        ['Declarative', 'Only Culm\'s own scripts run. The default, and what an agent produces.'],
        ['In-page island', 'Your own module, fully trusted, like the rest of the site\'s code.'],
        ['Framed island', 'A sandboxed frame with scripts and nothing else. The default for a package.'],
      ]),
      bounds('Not stopped', 'An in-page island can read the sign-in key. A framed island can leak the rows it was granted, and WebRTC from a frame is open (measured in Chromium; Safari and Firefox not run).'),
      docLinks([['Islands', DOCS + '/islands']]),
    ]),
    section([
      subhead('Packages from others.', 'A package is components and islands another author wrote, at an exact version or commit.'),
      specs([
        ['Disclosure', 'culm approve shows a person what the package holds, and asks for its name, typed. Nothing of the package runs when it is added.'],
        ['Lock file', 'The decision lives in the lock file, which the build enforces. It needs code review like any file that changes what runs.'],
        ['Agents', 'An agent can ask for a package; it cannot approve one.'],
      ]),
      bounds('What approval is not', 'Approval is a disclosure, not a safety review. A shell with a pseudo-terminal could still approve a package, as it could edit the lock file by hand.'),
      docLinks([['Packages', DOCS + '/packages']]),
    ]),
    moreFeatures(),
  ])
