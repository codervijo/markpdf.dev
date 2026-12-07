// Content-change dates for indexable pages that aren't in the guides registry
// (guides.mjs). Feeds the sitemap <lastmod> in astro.config.mjs.
//
// Bump a date ONLY when the page's visible content changes. Meta/tag-only
// commits (analytics, og:image) don't count — Google discounts lastmod that
// moves without a real change.
export const PAGE_UPDATED = {
  "/": "2026-10-30", // v1.D homepage retarget
  "/templates/": "2026-10-30", // v1.D hub prose
  "/templates/consulting-proposal/": "2026-10-30",
  "/templates/consulting-report/": "2026-10-30",
  "/templates/design-doc/": "2026-10-30",
  "/templates/freelance-proposal/": "2026-10-30",
  "/templates/pentest-report/": "2026-10-30",
  "/templates/project-kickoff/": "2026-10-30",
  "/templates/proposal-cover-letter/": "2026-10-30",
  "/templates/readme/": "2026-10-30",
  "/templates/web-design-proposal/": "2026-10-30",
};
