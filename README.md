# culm.dev

The website of [Culm](https://github.com/Culmjs/core), the JavaScript framework for building static sites with an agent. It is built with Culm itself: an ordinary folder site (`site.json`, one file per page in `pages/`, files in `assets/` and `fonts/`). The documentation is in its own repository, [Culmjs/docs](https://github.com/Culmjs/docs), served at [docs.culm.dev](https://docs.culm.dev).

## Running locally

Culm is not on npm yet, so the packages are built from a checkout of the core repository. Node.js 22.18 or later.

```sh
git clone https://github.com/Culmjs/core ../core
(cd ../core && npm ci && npm run pack:all)
npm install
npm install --no-save ../core/.pack/culmjs-core-*.tgz ../core/.pack/culmjs-tools-*.tgz
npm run dev      # generates the pages, then serves them and reloads on save
npm run build    # generates the pages, then writes the site to dist/
```

| Command | What it does |
| --- | --- |
| `npm run gen` | Writes `site.json` and `pages/*.json` from `scripts/`. |
| `npm run dev` | `gen`, then `culm dev`. |
| `npm run build` | `gen`, then `culm build` into `dist/`. |
| `npm run check` | `culm check`: validates and measures every page in Chrome. |

## Where things live

| Path | What it holds |
| --- | --- |
| `scripts/marketing.mjs` | The header, the footer, the home page (`/`) and the comparison page (`/compare`). |
| `scripts/features.mjs` | One page per large feature: `/agents`, `/webmcp`, `/generative-ui`, `/reading`, `/motion`, `/trust`, and `FACTS`, the list of every feature as concrete facts that every page ends with. |
| `scripts/flows.mjs` | The five data flows (authoring, WebMCP, generative UI, reading, hosting the MCP server), as data for `flow()`: each step names its actor and the payload that travels (a declaration, a call, a JSON line, a result). |
| `scripts/check-script-bytes.mjs` | After a build, checks the inline-script bytes the pages state (`SCRIPT_BYTES` in `lib.mjs`) against `dist/`. Run it after any motion change and update `SCRIPT_BYTES` if it fails. |
| `scripts/build-site.mjs` | `site.json`: look, fonts, page order and the page list. |
| `scripts/lib.mjs` | The helpers that write Culm nodes as data, the shared text styles (`T`), `flow()` (a data flow as one numbered spine, with actor chips and payloads), and `bars()` / `multiples()` (paired bars on one scale, as small multiples). |
| `scripts/css-budget.mjs` | Prints each page's CSS, HTML, element count and depth against Culm's ceilings. |
| `pages/`, `site.json` | Generated. Edit the scripts, then run `npm run gen`. |
| `assets/`, `fonts/` | Images and the one web font. |
| `.github/actions/culm` | The action that installs Culm, builds the site and uploads it for GitHub Pages. |

Culm's default CSS ceiling is 16,000 bytes a page. This site raises it to 20,000 in `culm.json` (`"limits": { "css": 20000 }`) for the home page, which carries the three pillars, six bench tabs and two flow diagrams at about 19,300 bytes; every other page stays under 16,000. The `limits.css` setting is on the core repository's main branch, committed locally and not pushed yet when this was written, so CI (which builds Culm from `Culmjs/core` main) needs that commit before the build accepts it. Nodes with the same style share a class, so every page draws from the same few style objects in `lib.mjs` (`T`, `spec`, `bars`, `bounds`, `flow`); bar widths round to steps of 4% for the same reason. Run `node scripts/css-budget.mjs` after a change. Prefer reusing a style over raising the ceiling: a larger ceiling means more blocking CSS and a slower first paint.

The diagrams are built from nodes, not from a `shape` diagram, so their step names and payloads are real text: they read top to bottom at every width and appear in each page's Markdown twin. In the diagrams the actor is "an agent such as Claude Opus"; every page that has one says once that Culm calls no model and that the flows are exercised by tests with scripted callers, not measured with Claude Opus.

Motion is Culm's own `motion` field, nothing else: the home headline's words rise from a mask on load, each flow's steps rise in order when it enters view, the generative UI bars slide in, and the `/motion` diagram drifts on a native CSS scroll timeline. Every page reads with JavaScript off and with reduced motion on: the compiler writes no hidden start state into the CSS (the host sets it, and only under `prefers-reduced-motion: no-preference`; the native timeline sits inside `@supports (animation-timeline: view())` and the same reduced-motion query).

## What the site may say

The site says only what a finished measurement or exit test shows, with its date. A comparative claim needs a favourable measurement; a capability claim needs a passing exit test. Every number names its record in `docs/comparison` of the core repository, and the conditions that bound a claim sit beside it (the `bounds()` boxes). A change to a figure comes with the record it comes from. Not for the site: the Build comparison against a coding agent, the four-verb claim, anything saying WebMCP tools help a visiting agent, "on npm", "same quality" (both arms passed the same functional checks; the blind-judged design scores favour Astro, and the site shows them), and fewer input tokens (only fewer output tokens is supported).

## Deploying

A push to `main` runs `.github/workflows/deploy.yml`: it checks out this repository, builds Culm from `Culmjs/core`, builds the site and publishes `dist/` to GitHub Pages. In the repository settings, set Pages to deploy from GitHub Actions and set the custom domain to `culm.dev`. If `Culmjs/core` is private, add a `CORE_READ_TOKEN` secret that can read it.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
