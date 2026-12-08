# Prompt History — markpdf.dev

<!-- Append new prompts at the bottom, newest last. Format:

## YYYY-MM-DD [optional title]
> <prompt text or short summary>

The dated H2 (`## YYYY-MM-DD`) is what `portfolio project check` parses
to surface "last AI prompt" per project. Keep entries append-only.
-->

## 2026-06-07 — scaffolded via portfolio new bootstrap

> Created project skeleton. Stack chosen, scaffolding written, git initialized.

## 2026-10-11 — tool page for the Save Page as Markdown or PDF extension
> "write the markpdf.dev and lamill.io landing page for save-page-pdf-md" (from a tabmill session;
> target "save webpage as pdf" at `/save-webpage-as-pdf/`, chosen by the operator over "markdown to pdf",
> which is this site's home query)
> → `src/pages/save-webpage-as-pdf.astro`; growth.md entry.

## 2026-10-14 — install button on /save-webpage-as-pdf/
> "add a button to use that chrome extension" (extension now live in the Chrome Web Store)
> → replaced the "coming soon" notice with UTM-tagged Add to Chrome buttons (notice + extension section) and kept the lamill.io hub link.

## 2026-10-14 — v1.C guide polish + shared guide kit
> "Improve the existing guide at /save-webpage-as-pdf/ … visuals, social cards, schema, brand consistency, freshness … reusable components" (brand: Markpdf; PRD slot v1.C)
> → guides.mjs registry, GuidePage/SiteHeader/ExtensionCta/MarkpdfCta/GuideFigure/RelatedGuide, /guides/ index, og:image support in Layout, sitemap lastmod. Asset slots pending operator files.

## 2026-10-30 — v1.D thin-page repair
> "use treg to find more SEO pages … low KD high to medium SV", "are all pages thick and useful based on our seo custom skill", "dont try to make me request indexing … make progress"
> → audit vs write-lamill-seo-page (4 thin pages); keyword shortlist via treg (SE Ranking) → PRD v1.D/v1.E; v1.D shipped locally: homepage retarget + convert-markdown-to-pdf content, SOW guide rewrite, hub prose/schema, de-templated template pages.

## 2026-10-30 — v1.E new low-KD pages
> "start v1.E"
> → SERP checks (treg); /guide/statement-of-work-vs-scope-of-work/, /guide/pandoc-markdown-to-pdf/ (commands verified on pandoc 3.11), /consulting-rate-calculator/ (interactive, SSR default), /templates/proposal-cover-letter/.

## 2026-10-30 — v1.F ten more pages
> "write another 10 pages using custom seo skills with thick useful pages, after finding 10 topics using low kd high sv topics from tregs"
> → 85-keyword SE Ranking batch via treg; 10 topics picked (KD ≤36, stable volume, ICP fit, no contract-language templates); written in 3 parallel forks, integrated + audited centrally.

## 2026-10-30 — v1.D–v1.F shipped
> "commit this" / "push it"
> → `ee31628` (v1.D) and `f7306ff` (v1.E + v1.F) pushed; CF Pages live in ~40s; 14 new URLs return 200, sitemap 9 → 23 URLs, both sitemaps force-resubmitted to GSC. Next: growth reviews 2026-11-11 (v1.C), 2026-11-27 (v1.D + earlier entries), 28d after first indexing for v1.E/v1.F pages.

## 2026-11-20 — IndexNow, repo rename, indexing audit
> "run project fix to ping IndexNow" / "rename markpdf to markpdf.dev and tell me how we can get those pages from discovered to indexed? are all our pages thick and useful per our custom skills?"
> → 21 URLs to IndexNow (CHECK_154 ✓); GitHub repo `codervijo/markpdf` → `markpdf.dev`, origin updated (CHECK_040); structural audit of 23 live URLs vs write-lamill-seo-page: all content pages pass; `/pricing/` thin (88 words); no og:image site-wide.

## 2026-11-20 — og:image for every page
> "add og:image"
> → `scripts/og.py` (uv inline-deps, Pillow; brand fonts vendored in `scripts/og-fonts/`, OFL) renders 1200×630 cards from each built page's H1 into `public/og/`; `Layout.astro` resolves explicit prop → `/og/<path>.png` → `/og/default.png`; homepage head gets og/twitter image; seo.test asserts og:image + file exists. New pages: build → `uv run scripts/og.py` → build.

## 2026-12-07 — small indexing fixes
> "just do small fixes now" (after "plan to get 10k impressions a month" — keyword research paused; SE Ranking out of capacity on treg)
> → sitemap `lastmod` for `/` + templates from `src/lib/page-dates.mjs` (real content dates, not git dates); `/pricing/` noindex + out of sitemap (22 URLs); vitest env jsdom → node (no test touches the DOM; `make test` was failing on missing jsdom).

## 2026-12-07 — v2 planning: 10k impressions/month
> "make a plan to get 10k impressions a month. check adjacent search terms" / "use serpstat" / "let us go with your plan" / "expand search surface first … low KD high/medium SV"
> → Serpstat related keywords (13 seeds) + DataForSEO Google Ads volumes; SE Ranking reads 3–5× lower. PRD v2 (A–H): content-first (markdown syntax, viewer, HTML→PDF, conversion, SOW), links last.

## 2026-12-08 — v2.B markdown syntax hub + 10 pages
> "start v2.B"
> → SERP checks (DataForSEO) for 10 queries; shared kit (`MdExample` renders with `src/lib/markdown.ts`, registry `hub: "markdown"`, `/markdown/` hub, nav/footer); 3 parallel forks wrote the pages, integrated + audited centrally; product CSS fixes (table alignment, task lists).

## 2026-12-08 — v2.C markdown syntax wave 2 + table generator
> "start v2.C"
> → registry + hub rows first; 3 forks (D: callouts/headings/images/center-text, E: html/footnotes/superscript/definition-lists, F: table generator + `md-table.mjs` + tests), each with live SERP checks; integrated + audited; fixes: GuidePage extraGraph merge, dl styles, print backgrounds, og.py H1 detection, JSON-LD `<` escaping.

## 2026-12-08 — v2.D markdown files + online viewer
> "start v2.D"
> → registry + hub rows; fork G built `/markdown/viewer/` (local-only, sanitised, print-to-PDF, `md-viewer.mjs` + tests), fork H wrote open-md-file / md-file / viewer-mac with vendor-sourced claims; integrated, audited, og cards.

## 2026-12-08 — v2.E HTML / webpage → PDF cluster
> "start v2.E" / "docs-only is fine, continue"
> → first fork launch denied by the permission classifier (briefs asked forks to download and run headless Chrome / WeasyPrint); relaunched with official-doc-sourced flags only, operator approved. Forks I (html-to-pdf) and J (mhtml, htm); hub section on `/save-webpage-as-pdf/`; no local-file claim for the extension.

## 2026-12-08 — v2.F format conversion guides
> "start v2.F" / "are we pushing our chrome extension enough and not too much? also, are all pages thick useful per our custom seo skills?"
> → Serpstat KD check for markdown ↔ HTML (low: 3–19); forks K (md↔html) and L (latex, pandoc templates, word→md). Audit answer: extension on 4 webpage-intent pages only, identical UTMs (no per-page attribution), not in nav/footer; all 54 pages pass the mechanical thickness bar.
