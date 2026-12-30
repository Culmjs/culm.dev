# culm.dev

The website of [Culm](https://github.com/Culmjs/core), the JavaScript framework for building static sites with an agent. It is built with Culm itself: an ordinary folder site (`site.json`, one file per page in `pages/`, files in `assets/` and `fonts/`). The documentation is in its own repository, [Culmjs/docs](https://github.com/Culmjs/docs), served at [docs.culm.dev](https://docs.culm.dev).

## Running locally

This site builds against the core repository's main branch, which can be ahead of the npm release, so the packages are built from a checkout. Node.js 22.18 or later. To start your own site from npm, run `npx culmjs init my-site`.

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
| `npm run build` | `gen`, then `culm build` into `dist/`, then `scripts/seo.mjs` and `scripts/publish.mjs`. |
| `npm run check` | `culm check`: validates and measures every page in Chrome. |

## Where things live

| Path | What it holds |
| --- | --- |
| `scripts/marketing.mjs` | The header, the footer, the home page (`/`) and the comparison page (`/compare`). |
| `scripts/features.mjs` | `/start` (the agent prompt, `AGENT_PROMPT`, also written into `llms.txt`), and one page per large feature: `/agents`, `/webmcp`, `/generative-ui`, `/reading`, `/motion`, `/trust`, and `FACTS`, every feature as concrete facts by area (a big value and a short label each), shown as tabs on the home page. |
| `scripts/examples.json`, `scripts/examples.mjs` | The examples gallery (`/examples`) and its band on the home page: one entry per example, and the page made from them. |
| `scripts/pictures.mjs` | Writes the 240, 360 and 640 px copies (also 960 and 1200 for the six large examples) of each `assets/examples/<name>.webp`. Needs `cwebp`; the copies are committed. |
| `scripts/social.mjs` | Writes the share picture of each page, `assets/social/<page>.jpg` (1200×630), from the logo, the page's title and the two Culm posters. A new page needs a line in its `CARDS`; the pictures are committed. |
| `scripts/publish.mjs` | Runs after `culm build`: lazy pictures with `srcset` and new-tab links to live examples. |
| `scripts/flows.mjs` | The five data flows (authoring, WebMCP, generative UI, reading, hosting the MCP server), as data for `flow()`: each step names its actor and the payload that travels (a declaration, a call, a JSON line, a result). |
| `scripts/seo.mjs` | After `culm build`: writes `robots.txt`, copies the phone icon to the site root and puts the agent prompt in `llms.txt`. Descriptions, share cards, structured data, `sitemap.xml` and `llms-full.txt` are Culm's own, from the page fields that `scripts/build-site.mjs` writes: a new page needs a line in its `DESCRIPTION` map. |
| `scripts/check-script-bytes.mjs` | After a build, checks the inline-script bytes the pages state (`SCRIPT_BYTES` in `lib.mjs`) against `dist/`. Run it after any motion change and update `SCRIPT_BYTES` if it fails. |
| `scripts/build-site.mjs` | `site.json`: look, fonts, page order and the page list. |
| `scripts/lib.mjs` | The helpers that write Culm nodes as data, the shared text styles (`T`), `flow()` (a data flow as one numbered spine, with actor chips and payloads), and `bars()` / `multiples()` (paired bars on one scale, as small multiples). |
| `scripts/css-budget.mjs` | Prints each page's CSS, HTML, element count and depth against Culm's ceilings. |
| `pages/`, `data/`, `site.json` | Generated. Edit the scripts, then run `npm run gen`. |
| `islands/copy.js`, `islands/copy.json` | The copy button on `/start`: an in-page island that puts the prompt on the clipboard. With scripts off, a link to `llms.txt` stays. |
| `assets/`, `fonts/` | Images and the one web font. `apple-touch-icon.png` is copied from the brand kit, and `og.png` stays for links shared before each page had a picture of its own. |
| `.github/actions/culm` | The action that installs Culm, builds the site and uploads it for GitHub Pages. |

Culm's CSS ceiling is 40,000 bytes a page by default. Every page of this site stays under 16,000 (`node scripts/css-budget.mjs`).

To add an example to the gallery: put its first screen in `assets/examples/<name>.webp` (1200×750), run `node scripts/pictures.mjs`, and add an entry to `scripts/examples.json`: `name`, `title`, `kind` (`website`, `agent` or `surface`), `text` (one sentence), `shows` (up to three short facts, shown on hover), `live` (or `null`), `limits` (or `null`), `source`, `dark` and `tags` (the filters, listed as `SHOWS` in `examples.mjs`). `wall: 3` or `2` asks for a large place in the wall at the top; the wall repacks itself for any count. The six large examples are `FIRST` in `examples.mjs`. After a change, take the social picture `assets/examples-social.jpg` (1200×630) again.

The diagrams are built from nodes, not from a `shape` diagram, so their step names and payloads are real text: they read top to bottom at every width and appear in each page's Markdown twin. In the diagrams the actor is "an agent such as Claude Opus"; every page that has one says once that Culm calls no model and that the flows are exercised by tests with scripted callers, not measured with Claude Opus.

The front page holds no flow: it is the hero with three pillar doors, the three pillars (each a heading, headline figures and calls to action), and the feature facts as tabs, one per area, each panel a row of big values with short labels and a button to the area's page. Feature pages end with a row of buttons to every other page. `/compare` has one panel per part of Culm (building sites, motion sites, the motion engine, reading, generated UI), current figures only and no dates on the figures; each part keeps one provenance note with a link to its record.

Lists of terms use one helper, `spec`/`specs` in `lib.mjs`: one item per row with an amber tick, the term as a bold title, its meaning under it in the muted colour, optional class words as outlined badges, hairlines between items, a hover tint and a quick rise on entering view (`specs(rows, true)` leaves the rise out, as `/motion` does to keep to native CSS motion). The numbered flows live on `/agents`, `/webmcp`, `/generative-ui` and `/reading`.

Motion is Culm's own `motion` field, nothing else. On the home page: the headline rises on load, each pillar heading's words rise from a mask on entering view, the headline figures rise in turn, and the comparison panel plays when its tab is chosen (a motion whose trigger is the tab state, `{ state: 'bench', is: <tab> }`: the two sides rise and the four bars slide in from their clipped tracks). Buttons have a hover layer. On the pillar pages each flow's steps rise in order, and the generative UI bars slide in; the `/motion` diagram drifts on a native CSS scroll timeline. Every page reads with JavaScript off and with reduced motion on: the compiler writes no hidden start state into the CSS (the host sets it, and only under `prefers-reduced-motion: no-preference`; native timelines sit inside `@supports (animation-timeline: view())` and the same query). Keep `ease: 'ease-out'` or few nodes for CSS-compiled motions: each one writes its own keyframes, and `expo-out` writes a long `linear()` curve.

## What the site may say

The site says only what a finished measurement or exit test shows, with its date. A comparative claim needs a favourable measurement; a capability claim needs a passing exit test. Every number names its record in `docs/comparison` of the core repository, and the conditions that bound a claim sit beside it (the `bounds()` boxes). A change to a figure comes with the record it comes from. Not for the site: the Build comparison against a coding agent, the four-verb claim, anything saying WebMCP tools help a visiting agent, "on npm", "same quality" (both arms passed the same functional checks; the blind-judged design scores favour Astro, and the site shows them), and fewer input tokens (only fewer output tokens is supported).

## Deploying

A push to `main` runs `.github/workflows/deploy.yml`: it checks out this repository, builds Culm from `Culmjs/core`, builds the site and publishes `dist/` to GitHub Pages. In the repository settings, set Pages to deploy from GitHub Actions and set the custom domain to `culm.dev`. If `Culmjs/core` is private, add a `CORE_READ_TOKEN` secret that can read it.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Motion timings

Keep motion quick: entrances 250 to 400 ms with 20 to 50 ms staggers, a tab change of about 300 ms in all, no delay before the first thing moves, `ease: 'ease-out'`, and nothing over 600 ms (the `/motion` scroll drift is the only 600). Tab panels play through a motion whose trigger is the tab's state (`{ state, is }`).
