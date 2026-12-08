import { describe, it, expect } from "vitest";
import { marked } from "marked";
import { generateTable, parseTable, parseDelimited, escapeCell } from "../lib/md-table.mjs";

marked.setOptions({ gfm: true, breaks: false }); // same as src/lib/markdown.ts

const sample = {
  header: ["Milestone", "Owner", "Due"],
  rows: [
    ["Discovery call", "Client", "Week 1"],
    ["Draft scope | budget", "Us", "Week 2"],
    ["Line one\nline two", "Both", ""],
  ],
  align: ["left", "center", "right"],
};

// Parse marked's HTML table: cells per row and align attributes.
function htmlTable(md) {
  const html = marked.parse(md);
  expect(html).toContain("<table>");
  const rows = [...html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) =>
    [...m[1].matchAll(/<t([hd])(?: align="(\w+)")?>([\s\S]*?)<\/t\1>/g)].map((c) => ({ align: c[2] ?? null, text: c[3] })),
  );
  return rows;
}

describe("escapeCell", () => {
  it("trims, escapes pipes and turns newlines into <br>", () => {
    expect(escapeCell("  a | b  ")).toBe("a \\| b");
    expect(escapeCell("one\r\ntwo \n three")).toBe("one<br>two<br>three");
    expect(escapeCell(undefined)).toBe("");
  });
});

describe("generateTable", () => {
  it("writes the delimiter row for each alignment", () => {
    const md = generateTable({ header: ["a", "b", "c", "d"], rows: [], align: ["none", "left", "center", "right"], style: "compact" });
    expect(md.split("\n")[1]).toBe("| --- | :-- | :-: | --: |");
  });

  it("pads aligned output to equal column widths", () => {
    const md = generateTable({ ...sample, style: "aligned" });
    const lines = md.split("\n");
    expect(new Set(lines.map((l) => l.length)).size).toBe(1);
    expect(lines[1]).toMatch(/^\| :-+ \| :-+: \| -+: \|$/);
  });

  it("fills short rows so every row has the same cell count", () => {
    const md = generateTable({ header: ["a", "b"], rows: [["1"]], style: "compact" });
    expect(md.split("\n")[2]).toBe("| 1 |  |");
  });
});

describe("round trip", () => {
  for (const style of ["aligned", "compact"]) {
    it(`generate → parse returns the same table (${style})`, () => {
      const back = parseTable(generateTable({ ...sample, style }));
      expect(back).toEqual({ header: sample.header, rows: sample.rows.map((r) => r.map((c) => c.trim())), align: sample.align });
    });
  }

  it("parses tables without outer pipes and with ragged rows", () => {
    const t = parseTable("Intro text\n\nName | Role\n:---|---:\nAna | Lead | extra\nBo\n\nAfter");
    expect(t).toEqual({ header: ["Name", "Role"], rows: [["Ana", "Lead"], ["Bo", ""]], align: ["left", "right"] });
  });

  it("returns null when there is no delimiter row", () => {
    expect(parseTable("| a | b |\n| 1 | 2 |")).toBeNull();
  });
});

describe("parseDelimited", () => {
  it("parses spreadsheet TSV, including quoted multi-line cells", () => {
    const tsv = 'Task\tNotes\nScope\t"Two\nlines"\nQuote\t"say ""hi"""\n';
    expect(parseDelimited(tsv)).toEqual([["Task", "Notes"], ["Scope", "Two\nlines"], ["Quote", 'say "hi"']]);
  });

  it("falls back to CSV when the first line has no tab", () => {
    expect(parseDelimited('a,b\n"1,5",2')).toEqual([["a", "b"], ["1,5", "2"]]);
  });

  it("pads ragged rows and ignores trailing newlines", () => {
    expect(parseDelimited("a\tb\tc\n1\n\n")).toEqual([["a", "b", "c"], ["1", "", ""]]);
  });
});

describe("marked renders generated tables", () => {
  for (const style of ["aligned", "compact"]) {
    it(`header, cell counts, alignment and escaped pipes survive (${style})`, () => {
      const rows = htmlTable(generateTable({ ...sample, style }));
      expect(rows).toHaveLength(4);
      for (const r of rows) expect(r).toHaveLength(3);
      expect(rows[0].map((c) => c.align)).toEqual(["left", "center", "right"]);
      expect(rows[0][0].text).toBe("Milestone");
      expect(rows[2][0].text).toBe("Draft scope | budget");
      expect(rows[3][0].text).toBe("Line one<br>line two");
    });
  }

  it("leaves unaligned columns without an align attribute", () => {
    const rows = htmlTable(generateTable({ header: ["a", "b"], rows: [["1", "2"]] }));
    expect(rows[0].map((c) => c.align)).toEqual([null, null]);
  });

  it("renders a table built from pasted TSV", () => {
    const [header, ...rest] = parseDelimited("Item\tCost\nAudit\t1|2\n");
    const rows = htmlTable(generateTable({ header, rows: rest, align: ["none", "right"] }));
    expect(rows[1].map((c) => c.text)).toEqual(["Audit", "1|2"]);
    expect(rows[1][1].align).toBe("right");
  });
});
