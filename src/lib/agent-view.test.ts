import { describe, expect, it } from "vitest";
import { markdownPath, pagePath, parseMarkdownLines } from "@/lib/agent-view";

const siteUrl = "https://owner.example";

describe("markdownPath", () => {
  it("maps the home page to /llms.txt", () => {
    expect(markdownPath("/")).toBe("/llms.txt");
  });

  it("maps every other page to its path plus .md", () => {
    expect(markdownPath("/resume")).toBe("/resume.md");
    expect(markdownPath("/roles/acme")).toBe("/roles/acme.md");
  });
});

describe("pagePath", () => {
  it("maps a Markdown Twin back to its page", () => {
    expect(pagePath(`${siteUrl}/roles/acme.md`, siteUrl)).toBe("/roles/acme");
  });

  it("maps the site itself to the home page", () => {
    expect(pagePath(siteUrl, siteUrl)).toBe("/");
  });

  it("leaves other files and other sites alone", () => {
    expect(pagePath(`${siteUrl}/resume.pdf`, siteUrl)).toBeUndefined();
    expect(pagePath(`${siteUrl}/llms-full.txt`, siteUrl)).toBeUndefined();
    expect(pagePath("https://github.com/owner/repo/README.md", siteUrl)).toBeUndefined();
    expect(pagePath(`${siteUrl}.evil.example/a.md`, siteUrl)).toBeUndefined();
  });
});

describe("parseMarkdownLines", () => {
  it("keeps blank lines and drops the trailing newline", () => {
    expect(parseMarkdownLines("a\n\nb\n")).toHaveLength(3);
  });

  it("names headings at any level", () => {
    expect(parseMarkdownLines("# Ada\n### Acme\n#hashtag").map(({ heading }) => heading)).toEqual(["Ada", "Acme", undefined]);
  });

  it("indents wrapped bullets past their marker", () => {
    expect(parseMarkdownLines("- one\n  - two\nthree").map(({ hangingIndent }) => hangingIndent)).toEqual([2, 4, 0]);
  });

  it("splits out links", () => {
    expect(parseMarkdownLines("- [Site](https://owner.example)")[0].segments).toEqual([
      { text: "- " },
      { text: "Site", url: "https://owner.example" },
    ]);
  });
});
