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
| `scripts/marketing.mjs` | The header, the footer, the home page and the comparison page. |
| `scripts/build-site.mjs` | `site.json`: look, fonts, page order. |
| `scripts/lib.mjs` | The helpers that write Culm nodes as data. |
| `pages/`, `site.json` | Generated. Edit the scripts, then run `npm run gen`. |
| `assets/`, `fonts/` | Images and the one web font. |
| `.github/actions/culm` | The action that installs Culm, builds the site and uploads it for GitHub Pages. |

A page may use at most 16,000 bytes of CSS; Culm refuses to build one that does. The home page sits just under it, so a new distinct style usually means removing another.

## What the site may say

The site says only what a finished measurement shows, with its date. Every number on the comparison page links to its record in `docs/comparison` of the core repository. A change to a figure comes with the record it comes from.

## Deploying

A push to `main` runs `.github/workflows/deploy.yml`: it checks out this repository, builds Culm from `Culmjs/core`, builds the site and publishes `dist/` to GitHub Pages. In the repository settings, set Pages to deploy from GitHub Actions and set the custom domain to `culm.dev`. If `Culmjs/core` is private, add a `CORE_READ_TOKEN` secret that can read it.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
