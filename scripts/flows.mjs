// The five data flows, as data for `flow()` in lib.mjs: [lane, title, note?, payload?, kind?].
// Step names follow the behaviour references in core/docs (mcp.md, app/actions.md, app/generative-ui.md, app/reading.md, hosting-mcp.md).
// A payload is what travels at that step. Field values in examples (book_table, the dates) are illustrations, not records.
import { flow } from './lib.mjs'

const AGENT = ['Agent', 'such as Claude Opus', 'agent']
const CULM = ['Culm', 'checks, then compiles', 'culm']

export const authoringFlow = () =>
  flow(
    [AGENT, ['Culm MCP server', 'culm mcp, six tools', 'culm'], ['Site folder', 'site.json and pages, with history', 'product'], ['dist/', 'static files', 'browser']],
    [
      [0, 'Reads the site', 'The revision, the pages and the authoring guide.', 'describe → revision, pages, guide'],
      [0, 'Sends one batch of ordered edits', 'Up to 32, at one base revision.', '{"baseRevision":12,"ops":[{"op":"insert","node":{…}}]}'],
      [1, 'Checks every edit against the document', 'Kinds, styles, ids, required content, the text range and the site\'s own rules. A broken rule saves nothing.', 'POLICY_VIOLATION · rule textRange · allowed 11 to 96'],
      [2, 'Saves the batch whole', 'A new revision, with diff and restore. Never half a batch.', 'revision 13'],
      [0, 'Checks the rendered layout', '42 checks at 1280, 834 and 390 px. A checked PNG, WebP or SVG of any node.', 'measure · render'],
      [1, 'Compiles', 'The same document gives the same bytes. The build makes no network request.', 'build'],
      [3, 'Static HTML and CSS', 'No runtime, no hydration. With one setting, a Markdown twin of each page, an llms.txt and an llms-full.txt.', 'index.html · index.html.md · llms.txt', 'out'],
    ],
  )

export const webmcpFlow = () =>
  flow(
    [['Agent', 'such as Claude Opus: one authors, one visits', 'agent'], ['Person', 'the owner, then a visitor', 'person'], CULM, ['Browser', 'the page and its tool script', 'browser']],
    [
      [0, 'Declares a tool on a form', 'An authoring agent marks a form, a live load, a click, a link or an island act.', '"tool": {"name":"book_table","description":"Book a table","confirm":"visitor"}'],
      [2, 'Checks the declaration', 'One origin, a unique name, a plain-text description, every field described. Refused on a form with a password field.', 'INVALID_NODE · or POLICY_VIOLATION, with a path'],
      [1, 'Turns tools on', 'Only a person, in a terminal: it lists every tool, then asks for the site\'s name, typed.', '$ culm agents on'],
      [2, 'Builds the pages', 'The tool table and the script go only on pages with a drawn tool.', '<script defer src="/_culm/agent.js" integrity="…">'],
      [3, 'Registers the visible tools', 'Only in a browser that has document.modelContext. Any other browser gets an ordinary page.', 'document.modelContext ← book_table'],
      [0, 'Calls the tool by name', 'A visiting agent sends the declared fields.', 'book_table({"date":"2026-12-06","guests":"2"})'],
      [3, 'Acts as a visitor would', 'Fills the form. A form that does not wait is checked and submitted.', 'set fields → checkValidity() → requestSubmit()'],
      [1, 'Sends it, when the form waits', 'A form declared confirm: "visitor" is filled, then the visitor presses send.', '{"pending":"visitor"}'],
      [0, 'Gets the result', 'The new state, a pending form, or the island\'s reply. A refusal says why.', '{"state":"ready"} · {"ok":false,"reason":"invalid","field":"guests"}', 'out'],
    ],
  )

export const genuiFlow = () =>
  flow(
    [['Agent', 'such as Claude Opus, called by the product', 'agent'], ['Product', 'its server and its page', 'product'], ['Culm surface', 'createSurface', 'culm'], ['Person', 'using the product', 'person']],
    [
      [0, 'Writes one operation per line', 'As JSON, or in the shorter outline spelling. The product gives it the surface\'s grammar from describeSurface.', '{"op":"add","node":{"kind":"text","props":{…}}}'],
      [1, 'Passes the text on as it comes', 'A chunk may end anywhere, even inside a line.', 'stream.write(chunk)'],
      [2, 'Applies each line alone', 'Against the surface\'s profile: its kinds, blocks, elements and depth. 500 lines a stream.', '{"line":1,"ok":true}'],
      [2, 'Refuses a bad line, and goes on', 'The line changes nothing. The next line is read as usual.', '{"line":2,"ok":false,"problems":[{"code":"INVALID_OPERATION","path":"line"}]}'],
      [1, 'Draws each patch', 'An applied line gives a patch. Queued patches drain in one frame.', 'view.patch(step.patches[0]) → true'],
      [3, 'Sees a valid page after every line', 'A refused operation never reaches the screen.', 'mountSurface'],
      [3, 'Presses, types, submits', 'The mount reports each event to the product.', 'SurfaceEvent'],
      [1, 'Decides what comes next', 'The product\'s own code answers the event: a new patch, or a new turn for its model.', 'surface.apply([…]) → patch', 'out'],
    ],
  )

export const readingFlow = () =>
  flow(
    [['Culm build', 'features.llms on', 'culm'], ['Static host', 'any file server', 'browser'], ['Reader', 'an agent such as Claude Opus, with no browser', 'agent']],
    [
      [0, 'Writes a twin of every page', 'The page\'s text and structure as Markdown, beside its HTML.', 'dist/agents/index.html.md'],
      [0, 'Writes llms.txt', 'The site\'s name, one link and one line per page, in page order. llms-full.txt holds every twin.', '- [Authoring with an agent](https://culm.dev/agents/index.html.md)'],
      [1, 'Serves them as plain files', 'No server code. They sit in dist/ with the pages.', 'GET /llms.txt → 200 text/plain'],
      [2, 'Reads the twin, not the HTML', 'Headings, text, lists, tables, links and alt text. No styling, no script.', 'GET /agents/index.html.md', 'out'],
    ],
  )

export const hostingFlow = () =>
  flow(
    [['Remote agent', 'such as Claude Opus', 'agent'], ['Product', 'its own transport and sign-in', 'product'], ['Culm MCP server', 'folderMcpOptions', 'culm'], ['Site folder', 'site.json and pages', 'browser']],
    [
      [0, 'Calls a tool over HTTP', 'Through the product\'s own transport.', 'POST /mcp · Authorization: Bearer …'],
      [1, 'Signs the caller in first', 'Not signed in: nothing reaches a server, nothing is applied.', '401 Sign in'],
      [2, 'Treats every caller as an agent', 'Built without local: true, so the setting that lets agents turn tools on is never read.', 'createMcpServer({ allow: protect ?? toolsOnGuard })'],
      [2, 'Refuses each person-only change', 'Each with its rule: backends, grants, secret, consent, protected, textRange, agents, package.', 'POLICY_VIOLATION · rule agents'],
      [3, 'Saves an allowed change', 'A remote caller can never turn tools on.', 'revision 14', 'out'],
    ],
  )
