import { describe, expect, it } from "vitest";
import { renderEntry, renderFull, renderIndex } from "../index";
import { content, detailPages, sentinels, siteUrl } from "./fixture";

const [role, project] = detailPages;

describe("renderEntry", () => {
  it("renders a Role's Detail Page as Markdown", async () => {
    await expect(renderEntry(role, siteUrl)).toMatchFileSnapshot("./__snapshots__/role.md");
  });

  it("renders a Project's Detail Page as Markdown", async () => {
    await expect(renderEntry(project, siteUrl)).toMatchFileSnapshot("./__snapshots__/project.md");
  });
});

describe("renderEntry invariants", () => {
  for (const page of detailPages) {
    const output = renderEntry(page, siteUrl);
    const linkUrls = [...output.matchAll(/\]\(([^)]*)\)|<(https?:[^>]*)>/g)].map(([, a, b]) => a ?? b);

    describe(page.kind, () => {
      it("leaves out Resume Bullets, counts, logos and Thumbnails", () => {
        for (const sentinel of Object.values(sentinels)) expect(output).not.toContain(String(sentinel));
      });

      it("links absolutely, with site pages under siteUrl", () => {
        expect(linkUrls.length).toBeGreaterThan(0);
        expect(linkUrls.every(url => /^https?:\/\//.test(url))).toBe(true);
        expect(output).toContain(`${siteUrl}/${page.kind}s/`);
        expect(output).not.toMatch(/\]\(\//);
      });

      it("starts with the H1, so there is no front matter", () => {
        expect(output).toMatch(/^# \S/);
      });
    });
  }
});

describe("renderFull", () => {
  it("is the index followed by each Role and Project with a Detail Page, joined", () => {
    expect(renderFull(content, siteUrl)).toBe(
      [renderIndex(content, siteUrl), renderEntry(role, siteUrl), renderEntry(project, siteUrl)].join("\n"),
    );
  });
});
