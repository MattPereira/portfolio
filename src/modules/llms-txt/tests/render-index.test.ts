import { describe, expect, it } from "vitest";
import { renderIndex } from "../index";
import { content, sentinels, siteUrl } from "./fixture";

describe("renderIndex", () => {
  it("renders the landing page as an llms.txt index", async () => {
    await expect(renderIndex(content, siteUrl)).toMatchFileSnapshot("./__snapshots__/index.md");
  });
});

describe("renderIndex invariants", () => {
  const output = renderIndex(content, siteUrl);
  const linkUrls = [...output.matchAll(/\]\(([^)]*)\)/g)].map(([, url]) => url);

  it("leaves out Resume Bullets, counts, logos and Thumbnails", () => {
    for (const sentinel of Object.values(sentinels)) {
      expect(output).not.toContain(String(sentinel));
    }
  });

  it("has no image paths", () => {
    expect(output).not.toMatch(/\.(png|jpe?g|svg|gif|webp)\b/i);
    expect(output).not.toContain("/content/");
  });

  it("links every site page absolutely, under siteUrl", () => {
    expect(linkUrls.every(url => /^(https?:\/\/|mailto:)/.test(url))).toBe(true);
    const siteLinks = linkUrls.filter(url => url.endsWith(".md") || url.endsWith(".txt"));
    expect(siteLinks.length).toBeGreaterThan(0);
    for (const url of siteLinks) expect(url.startsWith(`${siteUrl}/`)).toBe(true);
  });

  it("links the Resume's Markdown Twin", () => {
    expect(output).toContain(`- [Resume](${siteUrl}/resume.md)`);
  });

  it("links the Resume's PDF", () => {
    expect(output).toContain(`- [Resume PDF](${siteUrl}/resume.pdf)`);
  });

  it("gives a Role without a Detail Page no Markdown Twin link", () => {
    expect(linkUrls.filter(url => url.endsWith(".md"))).toEqual([
      `${siteUrl}/resume.md`,
      `${siteUrl}/roles/acme.md`,
      `${siteUrl}/projects/gizmo.md`,
    ]);
    expect(output).toContain("- Developer | Initech: Maintained TPS reports.");
  });

  it("renders sections in the order and with the labels it is given", () => {
    const reordered = renderIndex(
      { ...content, sections: [{ id: "education", label: "School" }, { id: "experience", label: "Work" }] },
      siteUrl,
    );
    expect([...reordered.matchAll(/^## (.*)$/gm)].map(([, heading]) => heading)).toEqual([
      "Job Search",
      "School",
      "Work",
      "Optional",
    ]);
  });

  it("starts with the H1, so there is no front matter", () => {
    expect(output.startsWith("# Ada Owner\n")).toBe(true);
  });
});
