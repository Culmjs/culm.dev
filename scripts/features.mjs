// One page per large feature: /agents, /webmcp, /generative-ui, /reading, /motion, /trust.
// Every statement is from a behaviour reference in core/docs; every number names its record and its date.
import { SCRIPT_BYTES, tabList, panel, toLink, bars, multiples, C, MONO, GH, px, pct, PADX, tx, col, row, box, grid, link, btn, h2, lead, section, frame, code, T, DOCS, REC, LINE, PAD, ROWPAD, twoUp, half, padded, headPair, paneLabel, hrow, kicker, spec, specs, display, h2big, modelNote, NOLEFT, rtable, mono, node } from './lib.mjs'
import { authoringFlow, webmcpFlow, genuiFlow, readingFlow, hostingFlow } from './flows.mjs'

// ---------------------------------------------------------------- shared parts
/**
 * Every feature as concrete facts (a count, a limit, a file or a command), one tab per area. Each fact is a big value and a short label.
 * Shown on the home page and at the foot of every feature page. Every fact is from a behaviour reference in core/docs.
 */
export const FACTS = [
  ['authoring', 'Authoring', '/agents', 'An agent edits the site over MCP, and every write is checked before it is saved.', [['6', 'MCP tools: describe, write, find, measure, render, build'], ['32', 'edits in one write, saved whole or not at all'], ['42', 'checks of the rendered layout at 1280, 834 and 390 px, light and dark'], ['11 to 96 px', 'a text range the site enforces; a broken rule saves nothing'], ['required', 'content cannot be removed, hidden or emptied'], ['restore', 'any revision as a new one, and diff two'], ['--full', 'imports HTML and CSS, literal JSX or JSONC']]],
  ['document', 'The document', '/agents', 'One JSON document, compiled to static HTML and CSS, the same bytes every time.', [['layers', 'for tablet, phone, print, dark mode, hover, focus and declared states on every node'], ['each', 'one page for every row of a data source'], ['filter, sort', 'the rows of a list, a table or a grid, with no server'], ['live data', 'lists, saving forms and sign-in, in the visitor\'s browser'], ['languages', 'in one folder, each page naming its translations'], ['40,000 B', 'of CSS a page by default, 2,000 elements, 12 levels']]],
  ['hosting', 'Hosting the MCP server', '/agents', 'Serve Culm\'s MCP server over your own transport and sign-in, with its guards.', [['401', 'before any tool runs, with your own sign-in'], ['8', 'person-only changes refused for every remote caller'], ['agents', 'no remote caller can turn tools on']]],
  ['webmcp', 'WebMCP', '/webmcp', 'Forms, loads, clicks, links and island acts declared as tools for a visiting agent. Experimental.', [['9', 'origins, from a form to a link and a button in a list\'s row'], ['culm agents on', 'a person, typing the site\'s name'], ['3,456 B', 'ceiling of the tool script'], ['experimental', 'Chromium with the testing flag only']]],
  ['genui', 'Generative UI', '/generative-ui', 'A product\'s model streams a page, and each line is checked before it reaches the screen.', [['500', 'lines a stream; a refused line changes nothing and the stream goes on'], ['1,500', 'elements a surface may hold'], ['6,000', 'characters of surface description for the model'], ['1', 'tool, culm_surface_event, all an MCP Apps view calls']]],
  ['reading', 'Reading', '/reading', 'A reader with no browser fetches Markdown, not HTML.', [['index.html.md', 'a Markdown twin beside every page'], ['llms.txt', 'one link per page'], ['llms-full.txt', 'every page in one file'], ['features.llms', 'one setting, on for new projects']]],
  ['motion', 'Motion and graphics', '/motion', 'Motion is a field on the node; GPU regions and graphics are opt-in nodes too.', [['7', 'triggers: load, enter-view, hover, press, scroll, pointer-x and a state'], ['1 to 4', 'motions on one node, each with its own trigger'], ['0 B', 'of motion script for a native scroll effect'], ['4,096 B', 'of checked GLSL a shader'], ['512 B', 'at most for a WebAssembly field, no imports'], ['PNG, WebP, SVG', 'from any node, with render']]],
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
const PAGES = [['Get started', '/start'], ['Authoring', '/agents'], ['WebMCP', '/webmcp'], ['Generative UI', '/generative-ui'], ['Reading', '/reading'], ['Motion and graphics', '/motion'], ['Trust', '/trust'], ['Every number', '/compare'], ['Every feature, in facts', '/']]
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
        ['42 checks', 'Measure runs 42 checks on the rendered page at 1280, 834 and 390 wide, light and dark, in each text direction: overflow, overlap, contrast, tap targets, sideways scroll and design findings, each with a fix.'],
        ['Every state', 'It then opens each dialog, popover and details, and sets each value of a state, so a fault behind a tab or in a menu is found too.'],
        ['Every problem at once', 'One run names all the problems of a site, and what a page asks for and does not have: an icon, a picture, a link to a page that is not there.'],
        ['Whole batches', 'A batch is saved whole or not at all, and a request key applies once.'],
        ['Budgets', 'By default a page may use 40,000 bytes of CSS, 2,000 elements and 12 levels of nesting. This site is held to them.'],
      ]),
    ]),

    section([
      subhead('What the document holds.', 'Everything a static site would bolt on is part of the document, and is checked like the rest.'),
      specs([
          ['Layers', 'Style layers on every node for tablet, phone, print, dark mode, hover, pressed and focus, for declared states that triggers change, and for a field of a row: a late train is red because its row says so.'],
          ['Data', 'List nodes filter, sort, group and nest over rows you pass in, and a visitor can filter, search and sort them on the page. Rows are checked against declared fields before anything compiles.'],
          ['A page for each row', 'each on a page builds one page for every row of a data source, with its own address, title, description and share picture. features.feed writes a feed.xml of the same rows.'],
          ['Forms', 'A question can follow an answer, a step moves on when its fields are right, and a field has a hint and an error that a screen reader reads with it. While a question is hidden, its answer is not asked for and not sent.'],
          ['Languages', 'One folder holds a site in several languages. Each page has its own language and direction and names its translations to search engines.'],
          ['Search and sharing', 'A page holds its description, share picture and structured data. With the site\'s address the build writes full addresses and a sitemap.xml.'],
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
      bounds('Not in Culm', 'Identity, accounts, audit of who called, and the transport. A remote caller can still fetch fonts, icons and images, build, measure and render. It is not offered add_package.'),
      docLinks([['Hosting recipe', DOCS + '/hosting-mcp'], ['The exit test', REC + 'stage-10b-exit.md']]),
    ]),
    moreFeatures(),
  ])

// ---------------------------------------------------------------- /webmcp
export const webmcp = () =>
  frame([
    pageHead('02', 'WebMCP · experimental', 'Your forms and buttons, as tools.', 'A site says which of its forms, live loads, clicks, links and island acts are tools. When a person turns tools on and the @culmjs/webmcp plug-in is listed, the build adds a script that registers them with the browser.', [
      bounds('Where this is proved, and where not', 'Experimental. Proved only in Chromium launched with the WebMCP testing flags (HeadlessChrome 156 and Chrome 158). No trial token has been tried. Safari and Firefox were not run. A browser without document.modelContext gets an ordinary page, and nothing measures whether the tools help a visiting agent.'),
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
          ['returns', 'Optional: which stored values, or the text of the node, the call brings back.'],
          ['fields', 'Optional: up to 12 questions of a list that only reads, such as a day and a number of people.'],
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
        ['Click', 'A trigger that sets, toggles, steps, scrolls, filters or sorts, or opens or closes a layer. No parameters.', ['page']],
        ['Link', 'A link to a page of the site, or to a part of one. The call answers with the address it leaves for.', ['page']],
        ['Row button', 'A button in the rows of a list. It is one tool, however many rows there are, and takes the field that names the row.', ['page', 'send']],
        ['Island act', 'An act an in-page island declares, with its declared inputs.'],
        ['Refused', 'A tool on or inside a form with a password field. Any other declaration inside a repeating node, and one hidden on every layout.'],
      ]),
    ]),
    section([
      subhead('What a call gives back.', 'The script does what the visitor\'s press does, so a live request is the one the page declares, made as the visitor.'),
      specs([
        ['Click', '{ "state": … }, the new value of the state it changes, or {}. A filter answers with counts: { "shown": 5, "total": 8 }.'],
        ['Live form', 'Sets the fields, checks validity, calls requestSubmit(). Returns { "state": … }: ready, empty or error.'],
        ['Static form', 'The same, then the page navigates: no result.'],
        ['Form that waits', 'Sets the fields, leaves the focus where it is and sends nothing. Returns { "pending": "visitor" }. With returns, the call stays open for up to 5 minutes and brings back what the server said after the visitor\'s press.'],
        ['While it waits', 'Every other tool of the page that acts answers busy, so nothing changes under the visitor\'s eyes. A site value the form sends must stand in it as text, or the site is refused.'],
        ['Island act', 'Whatever the island replies, copied through JSON.'],
        ['Refusal', '{ "ok": false, "reason": … }: invalid, with the field (nothing is sent, and the form is put back), busy, too-long, not-started, not-ready, or timeout after 10 seconds.'],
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
      subhead('One op per line. Or an outline.', 'JSON lines by default. The outline spelling reads an indented outline, one line per node, and turns it into nine of the surface\'s operations, through the same checks.'),
      twoUp(half([paneLabel('outline spelling'), code(OUTLINE)], {}), half([specs([
        ['A line', 'One operation as a JSON object, applied alone as a batch of one. A chunk may end anywhere.'],
        ['A refusal', 'The code, the path and the node id. The line changes nothing; the stream goes on.'],
        ['Ceilings', '500 lines a stream, 1,000,000 characters a line, and the profile\'s elements, up to 1,500, and depth.'],
        ['Same in, same out', 'The same lines into surfaces with the same id give the same patches.'],
      ])]), { gap: 40 }),
    ]),
    section([
      subhead('A surface that lives on.', 'After the first page is drawn, the product and its model go on changing it, and the person goes on using it.'),
      specs([
        ['Replace', 'One operation makes the surface look like a new tree. The patch holds only what differs, and what a person typed or opened stays.'],
        ['No stale answers', 'Every event says which revision it was made on, so an answer to a surface that has changed since can be refused.'],
        ['Rows that move', 'A person moves a row by a drag, the arrow keys or two presses. The event names its new neighbours.'],
        ['Every action, listed', 'surface.actions() gives each thing a surface can report, with a JSON Schema of what the event carries.'],
        ['In a page of your site', 'An island with the module @culmjs/surface/page draws a surface in a Culm page, and answerPage answers it on your server.'],
      ]),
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
    pageHead('04', 'Reading', 'Every page, also as Markdown.', 'With one setting the build writes a plain Markdown twin beside each page, one llms.txt that lists them and one llms-full.txt that holds them all. A reader that runs no browser reads the twin, not the HTML.'),
    section([readingStats(), readingBounds(), docLinks([['The record', REC + 'comparison/stage-10a.md'], ['Full comparison', '/compare']])]),
    flowBand('From the build to a reader.', 'Twins are files like any other: no server code, nothing to run.', readingFlow(), [modelNote()]),
    section([
      subhead('One setting.', 'New projects have it on. Existing projects stay off, and with it off the build is byte-equal to a build before the setting existed. With it on, the build adds files and changes none. This site has it on.'),
      twoUp(half([paneLabel('culm.json'), code('{ "features": { "llms": true } }')]), half([paneLabel('llms.txt'), code('# Culm\n\n> Open-source JavaScript framework …\n\n## Pages\n\n- [Authoring with an agent](https://culm.dev/agents/index.html.md): A Culm site is one versioned JSON document. …')]), { gap: 40 }),
    ]),
    section([
      subhead('What a twin leaves out.', 'A twin is the page\'s text and structure: headings, paragraphs, lists, tables, links, and the text of buttons and labels.'),
      specs([
        ['Live content', 'Written as one line naming its source, with no rows.'],
        ['Hidden nodes', 'A node hidden on every layout. One hidden on the phone only is kept, and so is the open panel of a set of tabs.'],
        ['Menus and dialogs', 'The header, the footer, every menu, and dialogs and popovers.'],
        ['Styling', 'No colour, size, spacing or layout.'],
        ['Images', 'Written as their alt text.'],
        ['Mail addresses', 'Not written, as on the page, unless the site says "hideEmails": false.'],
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
      bars('Script for a native scroll effect', 'Raw bytes, as recorded · a view() opacity scroll', [['Culm', '304 B', 304, true], ['GSAP 3.15.1', '118,275 B', 118275]]),
      bounds('Where GSAP leads', 'On the masked-letter scene, the phone sweep script took 20.62 ms in Culm against 6.34 ms in GSAP. The records are from before 0.0.1-beta.11, which leaves the 304 bytes out too. Every row, including that one, is on the comparison page.'),
      docLinks([['Motion engine rows', '/compare'], ['Motion records', GH + '/tree/main/docs/motion']]),
    ]),
    section([
      subhead('Triggers and steps.', 'A motion is a trigger and either a registered effect or checked steps with matching from and to values. A node takes up to four, each with its own trigger.'),
      specs([
        ['Triggers', 'load, enter-view, hover, press, scroll, pointer-x, and a state that gets a value.'],
        ['Targets', 'The node, its children, or its text split into lines, words or letters, with an optional mask. A stroked path can draw, and a block can travel along it.'],
        ['Frames', 'Opacity, place, scale, rotation, colour and background, and a clip from any side for a wipe.'],
        ['Pins', 'A scroll track can pin a container for up to 4,000 px and seek in either direction.'],
        ['Tiers', 'Native CSS where the browser can do it; a small host script, held to its byte ceiling, where it cannot.'],
        ['Fallbacks', 'A page is built to read with JavaScript off and with reduced motion on. The trial gate checked both.'],
      ], true),
    ], {}, {}),
    section([
      subhead('GPU and WebAssembly, opt in.', 'Shader regions and a bounded WebAssembly field run in a worker, under a generated strict Content Security Policy, and fall back to a static poster.'),
      specs([
        ['Opt in', '"features": { "gpu": true } in culm.json. A site without it keeps identical HTML, scripts and build identity.'],
        ['Its own canvas', 'A shader draws inside its region, so it scrolls with the page and takes a border, round corners and blocks that lie over it.'],
        ['Custom GLSL', 'A static checker: read-only inputs, 4,096 bytes of source, 64 loop passes, 16 texture reads and an operation budget per pixel.'],
        ['WebAssembly', 'One fixed page of memory and no imports, at most 512 bytes. A failing region falls back to its poster while the others paint.'],
        ['Policy', '\'wasm-unsafe-eval\' only on a page that runs a WebAssembly region. The GPU host loads lazily and is skipped under reduced motion or Save-Data.'],
        ['Flash limits', 'A last-pass limiter bounds how fast light can change, and slow frames lower the scale.'],
      ], true),
      docLinks([['GPU', DOCS + '/gpu']]),
    ]),
    section([
      subhead('Graphics are nodes.', 'Charts, diagrams, contours and stamps are shape nodes, drawn as SVG from data in the document. The diagram below is one.'),
      tx('p', 'Native CSS first: the diagram drifts as you scroll on a CSS view() timeline, with no motion script. Culm writes ' + SCRIPT_BYTES['/motion'] + ' bytes of inline script on this page; the one script it loads asks about cookies. With reduced motion on, or in a browser without scroll timelines, it stands still.', T.small),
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
        ['Charts', 'Round steps on the axis, numbers and money written as the page\'s language writes them, and a drawing of its own for the phone.'],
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
        ['No network', 'build and dev make no network request. The dev server binds 127.0.0.1 only. A page that check, measure or render opens can reach no outside address.'],
        ['Folders from others', 'A symbolic link planted in a site folder cannot make Culm write or delete outside it, and a page kept from an earlier build counts only when it is signed with a key outside the project.'],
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
      subhead('Consent is the visitor\'s.', 'What only a person may decide is left to that person, on the page and in the document.'),
      specs([
        ['Boxes', 'A required checkbox may not start ticked, and no tool can tick it. A write that makes such a box optional says so.'],
        ['Cookies', 'A site that names an analytics service asks first, by default. Nothing of the service loads before Accept, and a link opens the question again. This site does the same: see Cookie choice below.'],
        ['After a sign-out', 'Back does not show the signed-in page again.'],
      ]),
    ]),
    section([
      subhead('Packages from others.', 'A package is components and islands another author wrote, at an exact version or commit.'),
      specs([
        ['Disclosure', 'culm approve shows a person what the package holds, and asks for its name, typed. Nothing of the package runs when it is added.'],
        ['Lock file', 'The decision lives in the lock file, which the build enforces. It needs code review like any file that changes what runs.'],
        ['Agents', 'An agent in your own folder can ask for a package; it cannot approve one. A remote caller is not even offered it.'],
      ]),
      bounds('What approval is not', 'Approval is a disclosure, not a safety review. A shell with a pseudo-terminal could still approve a package, as it could edit the lock file by hand.'),
      docLinks([['Packages', DOCS + '/packages']]),
    ]),
    moreFeatures(),
  ])

// ---------------------------------------------------------------- /start
// The prompt a person pastes into a coding agent. It is also the "Get started" section of llms.txt (scripts/seo.mjs), so both say the same.
// Commands and tool names are from the core README and docs/mcp.md; lines stay short because a code block scrolls sideways, it does not wrap.
export const AGENT_PROMPT = `Build a website with Culm (https://culm.dev), the
JavaScript framework for websites that an agent builds.

1. Check that Node.js is 22.18 or later: node --version
2. Create the site and install it:
     npx culmjs init my-site
     cd my-site
     npm install
3. Connect Culm's MCP server as a stdio server:
     command: my-site/node_modules/.bin/culm
     arguments: ["mcp"]
     working directory: my-site
   If you cannot add an MCP server, edit site.json and
   pages/*.json in my-site directly instead.
4. Read the docs as Markdown before you write:
     https://docs.culm.dev/llms.txt
     https://docs.culm.dev/mcp-server/index.html.md
5. Call describe first. Each write takes up to 32 ordered
   edits and is saved whole or not at all: when one is
   refused, read the reason, fix the edit and write again.
6. Run npm run check and fix every problem it reports.
7. Run npm run build. The site is written to dist/.

The site I want: <describe your site here>`

export const start = () =>
  frame([
    pageHead('00', 'Get started', 'Start with your agent.', 'Paste one prompt into any coding agent that can run commands. It creates a Culm site, connects Culm\'s MCP server, checks every page and builds the site. Culm calls no model itself.'),
    section([
      subhead('The prompt.', 'Copy it, replace the last line with the site you want, and send it to your agent.'),
      // The copy button is an in-page island (islands/copy.js); with scripts off its fallback links to the same text in llms.txt.
      node('island', {}, { props: { island: 'copy', settings: { label: 'Copy the prompt', text: AGENT_PROMPT } } }, [link('The prompt as plain text, in llms.txt', 'https://culm.dev/llms.txt', { size: 15 })]),
      // Closed by default: a native details, so it opens and closes with scripts off too.
      node('details', { width: 'fill' }, { props: { summary: 'Show the prompt', marker: 'plus', foldOn: 'always' } }, [box([code(AGENT_PROMPT)], { padding: [16, 0, 0, 0], width: 'fill' })]),
    ]),
    section([
      subhead('Or by hand.', 'Node.js 22.18 or later. The packages are a beta. init writes a blank one-page site; dev previews it and reloads on save.'),
      code('npx culmjs init my-site\ncd my-site\nnpm install\nnpm run dev'),
      specs([
        ['npm run check', 'Validates every page and measures it in Chrome, at desktop and phone width.'],
        ['npm run build', 'Writes the site to dist/: static HTML and CSS.'],
        ['culm mcp', 'Serves the site to an agent over MCP: describe, write, find, measure, render and build.'],
      ]),
    ]),
    section([
      subhead('Connect the MCP server.', 'Add a stdio MCP server to your agent host with these settings.'),
      rtable(['Setting', 'Value'], [
        [[tx('p', 'Command', T.strong)], [mono('<site>/node_modules/.bin/culm', { color: C.text })]],
        [[tx('p', 'Arguments', T.strong)], [mono('["mcp"]', { color: C.text })]],
        [[tx('p', 'Working directory', T.strong)], [tx('p', 'the folder that holds your culm.json', T.body)]],
      ], { widths: [30, 70] }),
      docLinks([['The MCP server', DOCS + '/mcp-server'], ['Every reply', DOCS + '/mcp-server-every-reply']]),
    ]),
    section([
      subhead('For agents reading this.', 'Every page of this site and of the docs is also plain Markdown, listed in one file.'),
      specs([
        ['/llms.txt', 'Every page of culm.dev, with the prompt above.'],
        ['/llms-full.txt', 'Every page of culm.dev as Markdown, in one file.'],
        ['docs.culm.dev/llms.txt', 'Every page of the documentation.'],
        ['index.html.md', 'A Markdown twin beside every page.'],
      ]),
      docLinks([['llms.txt', 'https://culm.dev/llms.txt'], ['The docs', DOCS]]),
    ]),
    moreFeatures(),
  ])
