# Mind castle

A published research library at **https://mind.bekulov.com**, hosted on GitHub Pages with Discord-inspired colors.

## Publishing model

Content is maintained in this repository, then committed and pushed to GitHub Pages. There is no content creation through the site, browser-local workspace, inbox, channels, editor, or import flow. Existing browser storage from earlier versions is neither read nor erased. Old workspace bookmarks open the published observatory.

The landing page is the **Job observatory**, currently the site's published collection. A persistent side menu provides Jobs, Politics, Philosophy and Religion. Sections awaiting content clearly state that no research is published yet. On mobile, the menu opens from the header.

Politics contains Russia vs Ukraine war and Gender war. Religion contains Eastern Orthodoxy, Catholicism, Islam, Buddhism and Shinto. Philosophy contains Realism and Idealism, both in international relations. The sidebar uses collapsible Discord-style categories and compact hash-prefixed subsection links, all visible by default. Subsections have bookmarkable URLs; this is navigation, not a chat or content editor.

## Job observatory

`data/rpa-vacancies.json` contains 47 verified advertisements across 23 countries and six world regions, checked on 11 November 2026. The audit attempted all 62 previously active records and 37 historical Unknown records: 43 active listings were retained, 13 were closed, and six became Unknown. Four verified listings were added. Older postings retain their original dates and warnings. Direct and plausible fits are shown by default; stretch and lower-priority roles remain available. Counts describe this research sample, not total market demand or guaranteed availability.

The current pool contains 29 developer, six analyst, five team-lead, three manager and four product-owner roles. The search ledger preserves source checks, ten targeted discovery queries and the unfinished country/source register. No country is marked complete. The map counts each requisition once, including roles advertised in more than one country.

Follow [the canonical worldwide search protocol](docs/job-search.md) on every refresh. It adapts the former Jobflow prompt to Mind's static publication and evidence-based profile matching. `data/search-runs.json` records actual coverage and unresolved lanes; `data/job-history.json` retains historical and unverified records outside active results. The latest run is inventory maintenance with targeted follow-up, not a completed worldwide discovery search. Role-focus and region filters, map, pie chart and exports all use the same verified pool. Location is separate from work authorization and remote-residence eligibility.

The profile assessment uses user-supplied professional screenshots and language/role clarifications. Target roles include developer, manager, team lead, analyst and product owner. Confirmed languages are Russian, English, Lithuanian and French, plus a little Japanese. Each listing distinguishes relevant experience from requirements still to confirm. See `AGENTS.md` for future research criteria.

Visitors can search and filter vacancies, open employer links, review the career assessment and source methodology, and download research JSON. Filters are temporary; downloads do not publish or modify site content.

## Charts and map

The country pie chart shows filtered counts and percentages with stable colors and a clickable legend. Other charts summarize tools, fields, seniority and arrangements. The country–tool matrix supports drill-down.

The reusable `<mind-world-map>` component uses self-hosted geometry. Wheel scrolling over the map zooms at the cursor without modifier keys; scrolling outside moves the page. Dragging, keyboard controls and country labels provide alternate interactions. Counts follow the vacancy filters. Selecting a country opens a scrollable job popover on the map, listing every matching vacancy with its employer and location. Only selecting a job opens its source in a new tab. Close with Escape, the close button, or a click outside; map selection does not change filters or tabs.

`data/world-map.json` uses Natural Earth I geometry (Natural Earth 4.1.0 via world-atlas 2.0.2). Attribution and terms are in `data/world-map-LICENSE.txt`. Rebuild geometry with `npm run build:map`.

## Gender research and local backlog

The Gender war parent channel presents direct notes about sexual reputation, perceived access and effort, supplied on 29 October 2026 and revised on 30 October. A comparison table and two Plotly concept diagrams develop the explanatory model, including the substance-abuse/entrepreneurship analogy. Original, equal-access and reversed-access scenarios explore what the explanation predicts without inventing measurements. Evidence limits remain in a secondary disclosure. The separate dating speech is unchanged.

`data/gender-argument.js` holds all four language versions; `gender-research.js` renders the argument and loads the self-hosted Plotly bundle only when needed. `docs/gender-argument.md` records provenance and behavior. The previous starter material is retained in Git history; no raw backlog content is published.

Pending local `backlog/*.txt` inputs take priority under `AGENTS.md`. The entire directory is ignored. After integration and verification, originals are preserved in local `backlog/archive/` with a Europe/Vilnius timestamp. Only derived site content and project rules are committed.

## Languages

The header's EN / FR / JP / RU slider switches the complete published library between English, French, Japanese and Russian. Language is stored in the URL, so links can be shared and reloaded in the selected language. Switching preserves the current page, filters and chart state. Transcript downloads follow the selected language; original source PDFs and research datasets remain unaltered.

Publish all four versions together for every new or revised document. Follow [the translation workflow](docs/localization.md), including editorial review and `npm run test:i18n`. Dictionaries are self-hosted; visitors do not send content to a translation service. Translation coverage is tested separately from linguistic quality.

## Latest audit

See [the 11 November 2026 library audit](docs/library-audit-2026-11-11.md) for updated research, source checks, vacancy reconciliation and remaining verification work. All revised visitor-facing content ships in four languages.

## Development commands

```sh
npm install
npx playwright install chromium
npm start
npm test
```

Preview at `http://127.0.0.1:4173`. Tests cover read-only behavior, filters, counts, exports, profile details, maps, keyboard access, responsive layout and scrolling. No build is required for publication.

`app.js` renders the minimal published-site shell; `market.js` renders the observatory. Styles are in `styles.css`, `market.css`, `profile.css` and `world-map.css`. Preserve the root `CNAME`. Verify, commit and push each change as described in `AGENTS.md`.
