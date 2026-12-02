# Site decisions

This file records how my website is set up and why, so I don't have to work it out again from the code. Each section covers one area of the site. When I change how something works, I update its section and the date.

It isn't part of the published site: Docusaurus only publishes `docs/`, `blog/`, and `src/pages/`.

## API reference pages

Last updated: 2026-11-30

The Synonyms API sample has two kinds of pages:

- **Hand-written pages** — the overview, quickstart, and authentication guide in `docs/portfolio/api-docs/`.
- **Generated pages** — the API reference page and one page for each endpoint, in `docs/portfolio/api-docs/generated/synonyms-api/`.

The rest of this section is about the generated pages.

### Where the generated pages come from

`docusaurus-plugin-openapi-docs` builds the generated pages from the OpenAPI spec in `static/synonyms-api.yaml`. The plugin's settings are in `docusaurus.config.js`, under the `api` plugin ID and the `synonymsApi` entry. The generated files are committed to the repository, so the build doesn't run the generator.

Two templates in `src/openapi/` change what the generator writes:

- **`tag.mustache`** — the API reference page. It holds my prose: base URL, versioning, request conventions, pagination, the endpoint table, errors, and rate limits.
- **`info.mustache`** — the info page. The generated info page only repeated the overview, so it now redirects to the authentication guide and is unlisted. It can't be turned off, because every endpoint page links to it from its Authorization label.

### Regenerate with clean, then generate

`gen-api-docs` only creates files that don't exist yet. It never overwrites a generated page, so edits to the spec or the templates don't reach pages that already exist. That's how `synonyms.tag.mdx` fell behind `tag.mustache` without my noticing.

To regenerate, always run both commands:

```powershell
npx docusaurus clean-api-docs synonymsApi
```

```powershell
npx docusaurus gen-api-docs synonymsApi
```

Things to know when regenerating:

- **Hand edits are lost** — `clean-api-docs` deletes the whole folder. Make every change in the spec or a template, never in a generated file.
- **Line endings change** — the generator writes LF and my checkout uses CRLF, so Git shows every file as modified. Run `git diff` to find the real changes, and restore the files that only changed line endings.

### The sidebar is written by hand

The generator also writes `sidebar.ts`, but the site doesn't use it. The API reference category in `sidebars.js` lists each endpoint by hand, with a `className` such as `api-method post`. That class gives the sidebar item and the endpoint's card their colored method label; the colors are in `src/css/custom.css`.

When the spec gets a new endpoint, add it to `sidebars.js` too.

### The endpoint table

The Endpoints section of the API reference page uses `<EndpointTable>` from `src/components/EndpointTable/`. The table always matches the spec:

- **Data** — the `api-endpoints` plugin in `src/plugins/apiEndpoints.js` reads the spec at build time and passes every operation's method, path, and summary to the component.
- **Order** — rows follow the sidebar order, and each row links to the endpoint page with the same label in the sidebar.

### Copies for LLMs

`docusaurus-plugin-llms` builds `llms.txt`, `llms-full.txt`, and a `.md` copy of each page. The Copy for LLM button next to the breadcrumbs fetches that `.md` copy. Generated pages need some special handling:

- **Endpoint pages are left out** — they're mostly generated components with no prose of mine, so `ignoreFiles` skips `*.api.mdx`. It also skips `*.info.mdx`, because that page only redirects. `CopyForLLM` hides the button on these pages, using a pattern that matches every page under `generated/synonyms-api/` except the API reference page.
- **The API reference page is included** — it's my prose, so it gets a `.md` copy, a line in `llms.txt`, and the button.
- **The endpoint table has a Markdown copy** — the LLM plugin removes components and keeps their children. So `<EndpointTable>` wraps a Markdown version of the table. The site doesn't render it; only the `.md` copy shows it.
- **The Markdown table uses full URLs** — links that start with `/docs/` lose the site's `/ai-augmented-tech-writer/` base URL in the `.md` copies. Full `https://ankap18.github.io/...` URLs work everywhere.
- **The build checks the Markdown table** — nothing on the site shows it, so it could fall behind the spec without anyone noticing. The `api-endpoints` plugin compares it with the spec on every build. If an operation has no row, the build prints an `[api-endpoints]` warning.

When an endpoint is added or renamed, update the Markdown table in `tag.mustache`, then regenerate.

### Breadcrumbs on generated pages

`src/theme/DocBreadcrumbs/` puts the breadcrumbs and the Copy for LLM button in one row. The button sits in a wrapper that's always rendered and always aligned right. On pages without the button, the empty wrapper keeps the breadcrumbs on the left.

### Vale skips generated pages

`.vale.ini` turns off every style for `docs/portfolio/api-docs/generated/`. Vale doesn't check the prose in `tag.mustache` either, because the template isn't a Markdown file. Edit that prose with the same care as a writing sample.

### Known gaps

These issues are still open:

- **Root-relative links in `.md` copies** — links like `[Authentication](/docs/portfolio/api-docs/authentication)` lose the base URL in every page's `.md` copy, not only the API pages.
- **Spec link in the `.md` copy** — the last line of the API reference page links to `pathname:///synonyms-api.yaml`. That prefix only means something to Docusaurus.
