---
project: markpdf.dev
prd_version: 1
project_version: v1.F
status: active
owner: Vijo
last_updated: 2026-12-07
---

# markpdf.dev — PRD

## 1. Problem

<1-2 sentence problem statement — fill in: what user-facing problem
does this site solve? Who has it? Why does it matter?>

## 2. Users

<who uses this — target user, what they care about, rough audience size>

## 3. Goals & non-goals

**Goals:**
- <fill in>

**Non-goals:**
- <fill in>

## 4. Versions

Two-level versioning convention (canonical: `sites/portfolio/AI_AGENTS.md`):

- `vN` = major capability tier; SemVer-MAJOR semantics.
- `vN.X` = phase letter within a tier; internal slicing.

| Version | Theme | Acceptance |
|---|---|---|
| v0 | scaffold | local builds, CF wrangler.jsonc + public/_headers in place, repo initialized |
| v1 | SEO content surface | 20 indexable templates, guides and calculators, server-rendered, with schema, linked from the homepage and hubs |
| v2 | 10k impressions / month | Google crawls the site, and pages rank on page 1 for adjacent low-KD clusters (SOW examples, webpage/HTML → PDF, markdown viewer, markdown syntax). Target: 10k GSC impressions in a 28-day window. Content surface first, links last (operator, 2026-12-07) |

## 5. Phases

| Phase | Theme | Features | Status |
|---|---|---|---|
| **v0.A** | scaffolded | `portfolio new bootstrap` ran; standard files written; git initialized | ✅ |
| **v1.A** | templates + SEO baseline | templates library, homepage SEO, real 404 on CF Pages, noindex/sitemap-exclude app routes | ✅ |
| **v1.B** | template library expansion | 5 template/guide pages via shared `TemplatePage` | ✅ |
| **v1.C** | guide polish + shared guide kit | `src/lib/guides.mjs` registry (single source for dates, sitemap lastmod, index, cross-links); `GuidePage` (TechArticle schema + visible "Updated" date); reusable `ExtensionCta`, `MarkpdfCta`, `GuideFigure`, `RelatedGuide`; asset slots that render only when the file exists; page-specific og:image + `summary_large_image`; `/guides/` index + nav/footer links; applied to `/save-webpage-as-pdf/` | ✅ |
| **v1.D** | thin-page repair (crawl path) | homepage retargeted to "convert markdown to pdf" with real SSR content + direct links to every guide/template; SOW guide brought to the write-lamill-seo-page bar (direct answer, worked example incl. failure case, real FAQs); `/templates/` and `/guides/` hubs get unique prose, schema, metadata in limits; template pages lose the shared H2 skeleton + repeated CTA sentence | ✅ |
| **v1.E** | new low-KD pages | SOW vs scope of work (480/KD 7), pandoc markdown to pdf (480/20), consulting rate calculator (320/17), proposal cover letter (260/6); Volumes: SE Ranking via treg, US, 2026-10 | ✅ |
| **v1.F** | 10 more low-KD pages | 10 topics chosen from treg keyword data (low KD, highest volume, ICP fit), each built to the write-lamill-seo-page bar (SERP checked, direct answer, worked example with failure case, real FAQs, schema, linked from hubs + homepage): proposal format, proposal vs quote, fixed price vs T&M, markdown to docx, day rate calculator; README, design doc, pentest report, consulting report, project kickoff templates | ✅ |
| **v2.A** | plan lock — 10k impressions | adjacent-term research 2026-12-07: Serpstat related-keywords (13 seeds, ~800 kw, KD) + DataForSEO Google Ads volumes (66 head terms) — the two agree; SE Ranking reads ~3–5× lower. Google Ads groups close variants under one volume → count each cluster once. Winnable rule: KD ≤ 25 (Serpstat), cluster volume ≥ 1k. Order: content surface first (operator, 2026-12-07), links later | ✅ |
| **v2.B** | markdown syntax — wave 1 (10 pages) | `/markdown/` hub + one page per cluster (US vol / Serpstat KD): quotes & blockquotes 33.1k/27, line break & new line 14.8k/17, lists (numbered, bullet, nested) 14.8k/18, tables 12.1k/17, comments 9.9k/23, links 8.1k/19, checkboxes & task lists 6.6k/24, strikethrough 6.6k/9, indent 4.4k/19, code blocks 2.9k/8. Each: direct answer, renderer differences (GitHub / CommonMark / Obsidian / Pandoc), failure cases, "render it as a PDF" step. Built 2026-12-08: 11 URLs (hub + 10), `MdExample` renders examples with the product renderer, Markdown nav/footer column, table-alignment + task-list CSS fixed in `.doc-preview` | ✅ |
| **v2.C** | markdown syntax — wave 2 + table generator | info box / callouts 3.6k/7, headers 2.4k/12, images & image size 1.9k/15, center text 1.9k/23, markdown in HTML 1.9k/6, footnotes & citations 1.6k/2, superscript 1.3k/23, definition lists 1k/2; SSR markdown table generator tool (2.4k/4). Built 2026-12-08: 9 URLs; generator logic in `src/lib/md-table.mjs` (15 tests incl. marked round-trip); `.doc-preview` dl styles; PDF export keeps backgrounds (`print-color-adjust`); JSON-LD `<` escaped site-wide | ✅ |
| **v2.D** | markdown files + online viewer | online markdown viewer with PDF export (2.4k/18); how to open an .md file (2.9k/8); .md file extension (1.9k/10); markdown viewer for Mac (1.9k/6). Built 2026-12-08: `/markdown/viewer/` (local-only, DOMPurify on user files, print-to-PDF; helpers in `src/lib/md-viewer.mjs`, 12 tests), `/markdown/open-md-file/`, `/markdown/md-file/`, `/markdown/viewer-mac/` (third-party claims sourced to vendor pages, no prices) | ✅ |
| **v2.E** | HTML / webpage → PDF cluster | `/save-webpage-as-pdf/` becomes hub; HTML file → PDF (22.2k/23), MHTML → PDF (1.3k/22), HTM → PDF (720/19); each funnels to the extension. Built 2026-12-08: `/guide/html-to-pdf/`, `/guide/mhtml-to-pdf/`, `/guide/htm-to-pdf/` + hub section on `/save-webpage-as-pdf/`; CLI flags sourced from Chromium/WeasyPrint docs (not run locally, operator OK); no extension claim for local file:// pages (extension source not in workspace) | ✅ |
| **v2.F** | format conversion guides | Pandoc LaTeX / markdown → LaTeX (1.9k/3, 720/4), markdown ↔ HTML (1.9k / 1.6k; KD checked 2026-12-08, Serpstat US: "convert markdown to html" 390/7, "md to html" 720/19, "convert html to markdown" 480/7, "html to md converter" 390/3), Word → markdown (1k/21), Pandoc templates (590/2). Built 2026-12-08: `/guide/markdown-to-html/`, `/guide/html-to-markdown/`, `/guide/markdown-to-latex/`, `/guide/pandoc-templates/`, `/guide/word-to-markdown/`; marked/micromark output verified by running, Pandoc claims from the manual only (not run) | ✅ |
| **v2.G** | SOW cluster | blocked on legal review (see §6); then index the 2 SOW templates + SOW examples guide: SOW template 2.9k/30, IT SOW template 2.9k/29, SOW template Word 2.9k/22, SOW example 1.3k/13 | ⏳ |
| **v2.H** | get crawled (external links) | links from operator's own sites; template listings (awesome-lists, GitHub template repos); dev.to/Hashnode post. KPI: indexed count (1/22 at 2026-12-07) | ⏳ |

## 6. Open questions

- *(append-only log; mark answered with date but never delete)*
- 2026-12-07 — Has the contract wording in the two SOW templates (`/templates/scope-of-work/`, `/templates/statement-of-work/`) been legally reviewed? Blocks v2.G. *(open — operator)*
- 2026-12-08 — Product gaps found while writing v2.B (pages describe them honestly): (1) headings get no IDs, so `[x](#heading)` links in Markpdf documents go nowhere (`src/lib/markdown.ts`); (2) no syntax highlighting in code blocks. Add to a phase? *(open — operator)*
