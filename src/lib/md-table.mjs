// Markdown (GFM) table generation and parsing. Pure functions, no DOM: used at
// build time for the table generator's server-rendered example and in the
// browser by the same page. Tested in src/__tests__/md-table.test.js, including
// against marked (the renderer Markpdf exports with).

/** @typedef {"none" | "left" | "center" | "right"} Align */

const ALIGNS = ["none", "left", "center", "right"];

/** Display width in code points. Wide characters (CJK, most emoji) take two
 *  columns in a monospace editor, so aligned output can look off by a little
 *  around them; the table still renders correctly. */
const width = (s) => [...s].length;

/** One cell's text → Markdown cell content: trimmed, pipes escaped,
 *  line breaks turned into <br> (a raw newline would end the table row). */
export function escapeCell(text) {
  return String(text ?? "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .replace(/\|/g, "\\|")
    .replace(/[ \t]*\n[ \t]*/g, "<br>");
}

/** Markdown cell content → plain cell text (inverse of escapeCell). */
export function unescapeCell(md) {
  return String(md ?? "")
    .trim()
    .replace(/\\\|/g, "|")
    .replace(/<br\s*\/?>/gi, "\n");
}

function delimiter(align, w) {
  const n = Math.max(3, w);
  if (align === "left") return ":" + "-".repeat(n - 1);
  if (align === "right") return "-".repeat(n - 1) + ":";
  if (align === "center") return ":" + "-".repeat(n - 2) + ":";
  return "-".repeat(n);
}

function pad(s, w, align) {
  const gap = w - width(s);
  if (gap <= 0) return s;
  if (align === "right") return " ".repeat(gap) + s;
  if (align === "center") {
    const left = Math.floor(gap / 2);
    return " ".repeat(left) + s + " ".repeat(gap - left);
  }
  return s + " ".repeat(gap);
}

/**
 * Build a GFM table.
 * @param {{ header: string[], rows: string[][], align?: Align[], style?: "aligned" | "compact" }} t
 * @returns {string}
 */
export function generateTable({ header, rows, align = [], style = "aligned" }) {
  const cols = Math.max(1, header.length, ...rows.map((r) => r.length));
  const al = Array.from({ length: cols }, (_, i) => (ALIGNS.includes(align[i]) ? align[i] : "none"));
  const grid = [header, ...rows].map((r) => Array.from({ length: cols }, (_, i) => escapeCell(r[i])));

  if (style === "compact") {
    const line = (cells) => "| " + cells.join(" | ") + " |";
    const delim = "| " + al.map((a) => delimiter(a, 3)).join(" | ") + " |";
    return [line(grid[0]), delim, ...grid.slice(1).map(line)].join("\n");
  }

  const widths = al.map((_, i) => Math.max(3, ...grid.map((r) => width(r[i]))));
  const line = (cells) => "| " + cells.map((c, i) => pad(c, widths[i], al[i])).join(" | ") + " |";
  const delim = "| " + al.map((a, i) => delimiter(a, widths[i])).join(" | ") + " |";
  return [line(grid[0]), delim, ...grid.slice(1).map(line)].join("\n");
}

/** Split a table row on pipes that aren't escaped with a backslash. */
function splitRow(line) {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|") && !s.endsWith("\\|")) s = s.slice(0, -1);
  const cells = [];
  let cur = "";
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "\\" && s[i + 1] === "|") {
      cur += "\\|";
      i++;
    } else if (s[i] === "|") {
      cells.push(cur);
      cur = "";
    } else {
      cur += s[i];
    }
  }
  cells.push(cur);
  return cells;
}

const DELIM_CELL = /^\s*:?-+:?\s*$/;

/**
 * Parse the first GFM table found in `md` back into header, rows and
 * alignment. Returns null when there's no header + delimiter row pair.
 * @param {string} md
 * @returns {{ header: string[], rows: string[][], align: Align[] } | null}
 */
export function parseTable(md) {
  const lines = String(md ?? "").replace(/\r\n?/g, "\n").split("\n");
  for (let i = 0; i + 1 < lines.length; i++) {
    if (!lines[i].includes("|")) continue;
    const delimCells = splitRow(lines[i + 1]);
    if (!lines[i + 1].includes("-") || !delimCells.every((c) => DELIM_CELL.test(c))) continue;
    const header = splitRow(lines[i]).map(unescapeCell);
    if (header.length !== delimCells.length) continue;
    const align = delimCells.map((c) => {
      const t = c.trim();
      const l = t.startsWith(":");
      const r = t.endsWith(":");
      return l && r ? "center" : l ? "left" : r ? "right" : "none";
    });
    const rows = [];
    for (let j = i + 2; j < lines.length && lines[j].trim() !== ""; j++) {
      const cells = splitRow(lines[j]).map(unescapeCell);
      // GFM: extra cells are ignored, missing cells are empty.
      rows.push(Array.from({ length: header.length }, (_, k) => cells[k] ?? ""));
    }
    return { header, rows, align };
  }
  return null;
}

/**
 * Parse text copied from Excel / Google Sheets (tab-separated) or CSV into rows.
 * Tab is used if the first line contains one, otherwise comma. Handles quoted
 * cells, including quotes doubled inside them and line breaks within a cell
 * (both spreadsheets quote those when copying).
 * @param {string} text
 * @returns {string[][]}
 */
export function parseDelimited(text) {
  const src = String(text ?? "").replace(/\r\n?/g, "\n").replace(/\n+$/, "");
  if (!src) return [];
  const sep = src.split("\n")[0].includes("\t") ? "\t" : ",";
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        quoted = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"' && cell === "") {
      quoted = true;
    } else if (ch === sep) {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }
  row.push(cell);
  rows.push(row);
  const cols = Math.max(...rows.map((r) => r.length));
  return rows.map((r) => Array.from({ length: cols }, (_, i) => (r[i] ?? "").trim()));
}
