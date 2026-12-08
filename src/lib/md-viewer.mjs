// Pure helpers for the online Markdown viewer (/markdown/viewer/). Used by the
// page's bundled script and by src/__tests__/md-viewer.test.js. No DOM, no I/O.

/** Extensions the viewer accepts from the file picker / drag-and-drop. */
export const ACCEPTED_EXTENSIONS = [".md", ".markdown", ".mdown", ".mkd", ".txt"];

/** Largest file the viewer will read, in bytes (keeps the tab responsive). */
export const MAX_BYTES = 2 * 1024 * 1024;

/**
 * Whether a dropped or picked file looks like Markdown or plain text.
 * Browsers report .md files with an empty type or "text/markdown", so the
 * extension decides first and the MIME type is only a fallback.
 */
export function isMarkdownFile(name, type = "") {
  const lower = String(name ?? "").toLowerCase();
  if (ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext))) return true;
  return type === "text/markdown" || type === "text/x-markdown" || type === "text/plain";
}

/**
 * Title for the printed PDF (browsers use document.title as the default file
 * name). First ATX or setext H1 outside fenced code; else the file name
 * without its extension; else "Markdown document".
 */
export function titleFromMarkdown(md, fileName = "") {
  const lines = String(md ?? "").replace(/\r\n?/g, "\n").split("\n");
  let fence = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const f = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (f) {
      if (!fence) fence = f[1][0];
      else if (f[1][0] === fence) fence = null;
      continue;
    }
    if (fence) continue;
    const atx = line.match(/^ {0,3}#(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/);
    if (atx && atx[1]) return cleanTitle(atx[1]);
    const next = lines[i + 1];
    if (line.trim() && next !== undefined && /^ {0,3}=+[ \t]*$/.test(next) && !/^ {0,3}[-*+>]|^ {4}/.test(line)) {
      return cleanTitle(line);
    }
  }
  const base = String(fileName ?? "").replace(/^.*[\\/]/, "").replace(/\.[^.]+$/, "").trim();
  return base || "Markdown document";
}

/** Strip inline Markdown and characters file systems reject; cap the length. */
export function cleanTitle(text) {
  const t = String(text)
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[\\/:*?"<>|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return (t.length > 80 ? t.slice(0, 80).trim() : t) || "Markdown document";
}

/**
 * Render headings as styled divs (classes md-h md-hN, styled by MdExample's
 * global CSS) so a previewed document's "# Title" doesn't add a second <h1>
 * to the page outline. Same transform as src/components/MdExample.astro.
 * The printed PDF keeps real headings.
 */
export function demoteHeadings(html) {
  return String(html).replace(/<(\/?)h([1-6])(?=[\s>])/g, (_m, close, lvl) =>
    close ? "</div" : `<div role="presentation" class="md-h md-h${lvl}"`,
  );
}
