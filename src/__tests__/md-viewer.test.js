import { describe, it, expect } from "vitest";
import { isMarkdownFile, titleFromMarkdown, cleanTitle, demoteHeadings } from "../lib/md-viewer.mjs";

describe("isMarkdownFile", () => {
  it("accepts markdown and text extensions regardless of MIME type", () => {
    for (const n of ["README.md", "notes.MARKDOWN", "a.mdown", "b.mkd", "c.txt"]) {
      expect(isMarkdownFile(n, "")).toBe(true);
    }
  });
  it("falls back to the MIME type", () => {
    expect(isMarkdownFile("file", "text/markdown")).toBe(true);
    expect(isMarkdownFile("file", "text/plain")).toBe(true);
  });
  it("rejects other files", () => {
    expect(isMarkdownFile("photo.png", "image/png")).toBe(false);
    expect(isMarkdownFile("doc.pdf", "application/pdf")).toBe(false);
    expect(isMarkdownFile("", "")).toBe(false);
  });
});

describe("titleFromMarkdown", () => {
  it("uses the first ATX H1", () => {
    expect(titleFromMarkdown("intro\n\n# Project *Brief*\n\n# Second")).toBe("Project Brief");
  });
  it("strips closing hashes and links", () => {
    expect(titleFromMarkdown("# [Acme](https://x.y) audit ##")).toBe("Acme audit");
  });
  it("uses a setext H1", () => {
    expect(titleFromMarkdown("Statement of Work\n=================\n\ntext")).toBe("Statement of Work");
  });
  it("ignores headings inside fenced code", () => {
    expect(titleFromMarkdown("```\n# not this\n```\n\n# Real title", "x.md")).toBe("Real title");
  });
  it("ignores H2 and '#tag' lines", () => {
    expect(titleFromMarkdown("## Sub\n#hashtag", "proposal-v2.md")).toBe("proposal-v2");
  });
  it("falls back to the file name, then a default", () => {
    expect(titleFromMarkdown("no headings", "C:\\docs\\notes.md")).toBe("notes");
    expect(titleFromMarkdown("", "")).toBe("Markdown document");
  });
});

describe("cleanTitle", () => {
  it("removes characters file systems reject", () => {
    expect(cleanTitle('Q3: "Plan" / v2?')).toBe("Q3 Plan v2");
  });
  it("caps very long titles", () => {
    expect(cleanTitle("a".repeat(200)).length).toBe(80);
  });
});

describe("demoteHeadings", () => {
  it("turns h1-h6 into divs and leaves other tags alone", () => {
    const out = demoteHeadings('<h1 id="a">T</h1><p>x</p><h3>S</h3><hr>');
    expect(out).toBe('<div role="presentation" class="md-h md-h1" id="a">T</div><p>x</p><div role="presentation" class="md-h md-h3">S</div><hr>');
    expect(out).not.toMatch(/<h[1-6]/);
  });
});
