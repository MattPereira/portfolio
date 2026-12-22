import { describe, expect, inject, it } from "vitest";
import { siteUrl } from "@/content/site";
import { markdownPath } from "@/lib/agent-view";

const baseUrl = inject("baseUrl");

describe("Agent View", () => {
  it("has Markdown to show for every page in the sitemap", async () => {
    const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
    const pathnames = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, url]) => url.slice(siteUrl.length) || "/");
    expect(pathnames).toContain("/");
    expect(pathnames.length).toBeGreaterThan(2);
    for (const pathname of pathnames) {
      const res = await fetch(`${baseUrl}${markdownPath(pathname)}`);
      expect(res.status, pathname).toBe(200);
      expect(await res.text(), pathname).toMatch(/^# /);
    }
  });

  it("offers the display settings and the agent prompt on every kind of page", async () => {
    for (const pathname of ["/", "/resume"]) {
      const html = await (await fetch(`${baseUrl}${pathname}`)).text();
      expect(html, pathname).toContain('aria-label="Display settings"');
      expect(html, pathname).toContain('id="ask-your-agent"');
    }
  });
});
