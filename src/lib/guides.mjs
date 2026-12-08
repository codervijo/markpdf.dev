// Single source of truth for guide metadata. Read by the guide pages (visible
// "Updated" date + TechArticle dates), the /guides/ index, the sitemap lastmod
// (astro.config.mjs), and cross-links. Plain .mjs so astro.config can import it.
//
// - published / updated: ISO dates. Bump `updated` when a guide's content changes.
// - ogImage: path under public/; emitted only once the file exists (see assets.mjs).
// - live: false = route not built yet; RelatedGuide links to it don't render.

export const GUIDES = [
  {
    path: "/save-webpage-as-pdf/",
    title: "How to Save a Webpage as a PDF",
    description:
      "Save any webpage as a PDF in Chrome, Edge, Firefox or Safari — and how to keep the article without the menus, ads and cookie banners that print with it.",
    published: "2026-10-12",
    updated: "2026-12-08",
    ogImage: "/og/save-webpage-as-pdf.png",
    live: true,
  },
  {
    path: "/guide/how-to-write-a-scope-of-work/",
    title: "How to Write a Scope of Work",
    description:
      "Write a scope of work step by step: deliverables, acceptance, exclusions and dates, with vague-vs-specific rewrites and a worked example.",
    published: "2026-07-24",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/guide/statement-of-work-vs-scope-of-work/",
    title: "Statement of Work vs Scope of Work",
    description:
      "The difference between a statement of work and a scope of work, which one your project needs, and the same project written both ways.",
    published: "2026-10-30",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/guide/pandoc-markdown-to-pdf/",
    title: "How to Convert Markdown to PDF with Pandoc",
    description:
      "Convert Markdown to PDF with Pandoc: the commands, a reusable defaults file, and fixes for the errors you'll hit. Tested on Pandoc 3.11.",
    published: "2026-10-30",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/consulting-rate-calculator/",
    title: "Consulting Rate Calculator",
    description:
      "Work out your minimum consulting hourly and day rate from income, expenses, time off and billable hours, with the formula shown.",
    published: "2026-10-30",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/guide/markdown-to-docx/",
    title: "How to Convert Markdown to DOCX (Word)",
    description:
      "Convert Markdown to DOCX with Pandoc: what becomes which Word style, a reference document for your own styles, and what gets lost.",
    published: "2026-10-30",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/guide/proposal-format/",
    title: "Proposal Format",
    description:
      "Client proposal format, section by section: what goes in each part, the order and why, a filled-in skeleton, and layout tips.",
    published: "2026-10-30",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/guide/proposal-vs-quote/",
    title: "Proposal vs Quote",
    description:
      "Proposal vs quote: what each contains, how to tell which a client needs, and the same request answered both ways.",
    published: "2026-10-30",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/guide/fixed-price-vs-time-and-materials/",
    title: "Fixed Price vs Time and Materials",
    description:
      "Fixed price vs time and materials: when each fits, who carries the risk, hybrid models, and one project priced both ways.",
    published: "2026-10-30",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/day-rate-calculator/",
    title: "Day Rate Calculator",
    description:
      "Calculate a day rate from the salary you're replacing, days off, unbilled days and costs, and see what an offered day rate is worth.",
    published: "2026-10-30",
    updated: "2026-10-30",
    live: true,
  },
  {
    path: "/markdown/quotes/",
    title: "Markdown Quotes and Blockquotes",
    description:
      "How to quote text in Markdown with >: multi-paragraph and nested blockquotes, quotes with lists or code inside, and why a quote runs on.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/line-break/",
    title: "Markdown Line Breaks and New Lines",
    description:
      "Add a line break in Markdown with two trailing spaces, a backslash or <br>, why a single Enter is ignored, and blank-line paragraph breaks.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/lists/",
    title: "Markdown Lists: Numbered, Bulleted and Nested",
    description:
      "Numbered, bulleted and nested lists in Markdown: start numbers, the indentation nested items need, and why a list restarts at 1.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/tables/",
    title: "Markdown Tables",
    description:
      "Markdown table syntax: header row, delimiter row, column alignment, pipes and line breaks inside cells, and what tables can't do.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/comments/",
    title: "Comments in Markdown",
    description:
      "Hide text in Markdown with an HTML comment or the [//]: # trick, which one stays in the HTML output, and where each one fails.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/links/",
    title: "Markdown Links",
    description:
      "Markdown link syntax: inline and reference links, titles, autolinks, links to headings, and the fixes for links that don't render.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/checkboxes/",
    title: "Markdown Checkboxes and Task Lists",
    description:
      "Make checkboxes in Markdown with - [ ] and - [x]: where task lists work, nesting, and why a checkbox shows up as plain text.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/strikethrough/",
    title: "Markdown Strikethrough",
    description:
      "Strike through text in Markdown with ~~double tildes~~, the single-tilde variant, where it isn't supported, and the HTML fallback.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/indent/",
    title: "How to Indent in Markdown",
    description:
      "How to indent text in Markdown: nested list content, why four spaces turn text into a code block, and what to use for a visual indent.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/code-blocks/",
    title: "Markdown Code Blocks",
    description:
      "Markdown code blocks: fenced and indented blocks, syntax highlighting by language, inline code, and showing backticks inside code.",
    hub: "markdown",
    published: "2026-12-07",
    updated: "2026-12-07",
    live: true,
  },
  {
    path: "/markdown/callouts/",
    title: "Markdown Callouts and Info Boxes",
    description:
      "Make a note, tip or warning box in Markdown: GitHub alert syntax, Obsidian callouts, the blockquote fallback, and where each one renders.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/headings/",
    title: "Markdown Headings",
    description:
      "Markdown heading syntax from # to ######, the underline style, heading IDs for links, and why a heading renders as plain text.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/images/",
    title: "Markdown Images and Image Size",
    description:
      "Add an image in Markdown with ![alt](path), set its size with HTML, make it a link, and fix images that show as a broken link.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/center-text/",
    title: "How to Center Text in Markdown",
    description:
      "Markdown has no centering syntax. Center text and images with HTML, what survives on GitHub and in PDFs, and what to use instead.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/html/",
    title: "HTML in Markdown",
    description:
      "Use HTML inside Markdown and Markdown inside HTML blocks: the blank-line rule, which tags work, and why Markdown inside a div isn't rendered.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/footnotes/",
    title: "Markdown Footnotes and Citations",
    description:
      "Add footnotes in Markdown with [^1], where footnotes are supported, numbering and placement, and how to cite sources in a document.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/superscript/",
    title: "Markdown Superscript and Subscript",
    description:
      "Write superscript and subscript in Markdown with <sup> and <sub>, the ^caret^ and ~tilde~ extensions, and Unicode characters.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/definition-lists/",
    title: "Markdown Definition Lists",
    description:
      "Markdown definition list syntax, which renderers support it, and the HTML <dl> and bold-term fallbacks when yours doesn't.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/table-generator/",
    title: "Markdown Table Generator",
    description:
      "Build a Markdown table in the browser: edit cells, set column alignment, paste rows from Excel or Google Sheets, and copy the Markdown.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/viewer/",
    title: "Online Markdown Viewer",
    description:
      "Open or paste a Markdown file and read it rendered in your browser, then save it as a PDF. Nothing is uploaded; the file stays on your device.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/open-md-file/",
    title: "How to Open an .md File",
    description:
      "Open a Markdown (.md) file on Windows, Mac, Linux or your phone: as plain text, rendered in an editor or browser, or converted to PDF.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/md-file/",
    title: "What Is an .md File?",
    description:
      "An .md file is a plain-text Markdown document. What's inside one, which programs open and edit it, and how to turn it into a PDF or Word file.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/markdown/viewer-mac/",
    title: "Markdown Viewers for Mac",
    description:
      "Ways to view Markdown files on a Mac: Quick Look, free and paid editors, VS Code preview, and the browser, with what each one handles.",
    hub: "markdown",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/guide/html-to-pdf/",
    title: "How to Convert an HTML File to PDF",
    description:
      "Convert an HTML file to PDF with your browser's print dialog, from the command line, or with an extension, and fix missing styles, images and cut-off pages.",
    hub: "webpage",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/guide/mhtml-to-pdf/",
    title: "How to Convert MHTML to PDF",
    description:
      "Turn an .mhtml or .mht web archive into a PDF: open it in Chrome or Edge and print to PDF, what breaks, and how to save pages as PDF in the first place.",
    hub: "webpage",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/guide/htm-to-pdf/",
    title: "How to Convert an HTM File to PDF",
    description:
      "An .htm file is an ordinary HTML page with a three-letter extension. Open it in a browser and save it as a PDF, and fix the files Word and email exports leave behind.",
    hub: "webpage",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/guide/markdown-to-html/",
    title: "How to Convert Markdown to HTML",
    description:
      "Convert Markdown to HTML with Pandoc, a JavaScript library or your editor: a full page or a fragment, GitHub-style tables and code, and safe HTML.",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/guide/html-to-markdown/",
    title: "How to Convert HTML to Markdown",
    description:
      "Convert HTML or a webpage to Markdown with Pandoc or a browser extension, and clean up the tables, divs, spans and attributes that don't map to Markdown.",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/guide/markdown-to-latex/",
    title: "How to Convert Markdown to LaTeX with Pandoc",
    description:
      "Turn Markdown into LaTeX with Pandoc: standalone documents vs fragments, math, citations, raw LaTeX in Markdown, and the errors you'll hit.",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/guide/pandoc-templates/",
    title: "Pandoc Templates: How They Work and How to Customize Them",
    description:
      "How Pandoc templates work: print the default, edit it, pass variables and metadata, use conditionals and loops, and where Pandoc looks for templates.",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/guide/word-to-markdown/",
    title: "How to Convert Word to Markdown",
    description:
      "Convert a Word document (.docx) to Markdown with Pandoc or Google Docs: what survives (headings, lists, tables, images), what doesn't, and the cleanup.",
    published: "2026-12-08",
    updated: "2026-12-08",
    live: true,
  },
  {
    path: "/save-webpage-as-markdown/",
    title: "Save a Webpage as Markdown",
    live: false,
  },
];

export const liveGuides = () => GUIDES.filter((g) => g.live);
// Markdown syntax pages live under /markdown/ (their own hub), not /guides/.
export const markdownPages = () => liveGuides().filter((g) => g.hub === "markdown");
export const generalGuides = () => liveGuides().filter((g) => g.hub !== "markdown");

export function getGuide(path) {
  const g = GUIDES.find((x) => x.path === path);
  if (!g) throw new Error(`guides.mjs: no entry for ${path}`);
  return g;
}

// "2026-10-14" → "October 2026"
export const formatMonthYear = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
