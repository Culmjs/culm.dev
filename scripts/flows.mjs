// The five data flows, as data for `flow()` in lib.mjs: [lane, title, note?, code?, kind?].
// Step names follow the behaviour references in core/docs (mcp.md, app/actions.md, app/generative-ui.md, app/reading.md, hosting-mcp.md).
// Code strings stay under 25 characters: a desktop lane is about 207 px wide at its narrowest.
import { flow } from './lib.mjs'

const AGENT = ['Agent', 'such as Claude Opus']

export const authoringFlow = () =>
  flow(
    [AGENT, ['Culm MCP server', 'culm mcp, six tools'], ['Site document', 'one versioned JSON file set'], ['Output', 'dist/, static files']],
    [
      [0, 'Reads the site', 'The revision, the pages and the authoring guide.', 'describe', 'agent'],
      [0, 'Sends one batch', 'Up to 32 ordered edits at one base revision.', 'write', 'agent'],
      [1, 'Checks every edit against the document', 'Kinds, styles, ids, required content, the text range and the site\'s own rules.'],
      [1, 'Or refuses it, with a code', 'A broken rule comes back with its code, path and node. Nothing is saved.', 'POLICY_VIOLATION'],
      [2, 'Saves the batch whole', 'A new revision, with diff and restore. Never half a batch.'],
      [0, 'Checks the rendered layout', '31 checks at 1280, 834 and 390 wide. A checked PNG, WebP or SVG of any node.', 'measure · render', 'agent'],
      [1, 'Compiles', 'The same document gives the same bytes. The build makes no network request.', 'build'],
      [3, 'Static HTML and CSS', 'No runtime, no hydration. A Markdown twin of each page and an llms.txt beside them.', null, 'out'],
    ],
  )

export const webmcpFlow = () =>
  flow(
    [['Agents', 'such as Claude Opus'], ['Person', 'the owner, then a visitor'], ['Culm', 'validate, then build'], ['Browser', 'the page and its tool script']],
    [
      [0, 'Declares a tool', 'An authoring agent marks a form, a live load, a click or an island act.', 'tool: {name, description}', 'agent'],
      [2, 'Checks the declaration', 'One origin, a unique name, a plain-text description, every field described. Refused on a form with a password field.'],
      [1, 'Turns tools on', 'Only a person, in a terminal: it lists every tool, then asks for the site\'s name, typed.', 'culm agents on'],
      [2, 'Builds the pages', 'The tool table and the script go only on pages with a drawn tool.', '_culm/agent.js'],
      [3, 'Registers the visible tools', 'Only in a browser that has document.modelContext. Any other browser gets an ordinary page.'],
      [0, 'Lists, then calls a tool', 'A visiting agent calls it by name, with the declared fields.', 'book_table({…})', 'agent'],
      [3, 'Acts as a visitor would', 'Fills the form, checks its validity, then submits; or clicks.', 'requestSubmit()'],
      [1, 'Confirms, when the form waits', 'A form declared to wait is filled and focused. The visitor sends it.', 'confirm: "visitor"'],
      [0, 'Gets the result', 'The new state, a pending form, or the island\'s reply. A refusal says why: invalid, not-ready, timeout.', '{state} · {pending}', 'out'],
    ],
  )

export const genuiFlow = () =>
  flow(
    [['Agent', 'such as Claude Opus, called by the product'], ['Product', 'its server and its page'], ['Culm surface', 'createSurface'], ['Person', 'using the product']],
    [
      [1, 'Describes the surface', 'The grammar, the kinds and the ceilings of one profile, in at most 6,000 characters.', 'describeSurface()'],
      [0, 'Writes one operation per line', 'As JSON, or in the shorter outline spelling.', '{"op":"add",…}', 'agent'],
      [1, 'Passes the text on as it comes', 'A chunk may end anywhere, even inside a line.', 'stream().write(chunk)'],
      [2, 'Applies each line alone', 'Against the surface\'s profile: its kinds, blocks, elements and depth. 500 lines a stream.'],
      [2, 'Refuses a bad line, and goes on', 'It gives back the code, path and node id. The line changes nothing.', 'INVALID_OPERATION'],
      [1, 'Draws each patch', 'An applied line gives a patch. Queued patches drain in one frame.', 'view.patch(patch)'],
      [3, 'Sees a valid page after every line', 'A refused operation never reaches the screen.', null, 'out'],
      [3, 'Presses, types, submits', 'The mount reports each event to the product.', 'SurfaceEvent'],
      [0, 'Takes the next turn', 'The product hands the event to its model.', null, 'agent'],
    ],
  )

export const readingFlow = () =>
  flow(
    [['Culm build', 'features.llms on'], ['Static host', 'any file server'], ['Reader', 'an agent such as Claude Opus, with no browser']],
    [
      [0, 'Writes a twin of every page', 'The page\'s text and structure as Markdown, beside its HTML.', 'index.html.md'],
      [0, 'Writes llms.txt', 'The site\'s name and one link per page, in page order.', '/llms.txt'],
      [1, 'Serves them as plain files', 'No server code. They sit in dist/ with the pages.'],
      [2, 'Fetches llms.txt', 'Every page\'s twin, by a root-relative link.', null, 'agent'],
      [2, 'Reads the twin, not the HTML', 'Headings, text, lists, tables, links and alt text. No styling, no script.', null, 'out'],
    ],
  )

export const hostingFlow = () =>
  flow(
    [['Remote agent', 'such as Claude Opus'], ['Product', 'its own transport and sign-in'], ['Culm MCP server', 'folderMcpOptions'], ['Site folder', 'site.json and pages']],
    [
      [0, 'Calls a tool over HTTP', 'Through the product\'s own transport.', null, 'agent'],
      [1, 'Signs the caller in first', 'Not signed in: 401. Nothing reaches a server, nothing is applied.', '401'],
      [2, 'Treats every caller as an agent', 'Built without local: true, so the project setting that lets agents turn tools on is never read.'],
      [2, 'Refuses each person-only change', 'Each with its rule: backends, grants, secret, protected, textRange, agents, package.', 'rule: "agents"'],
      [3, 'Saves an allowed change', 'A remote caller can never turn tools on.', null, 'out'],
    ],
  )
