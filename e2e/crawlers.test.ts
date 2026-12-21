import { describe, expect, inject, it } from "vitest";
import { siteUrl } from "@/content/site";

const baseUrl = inject("baseUrl");

describe("/robots.txt", () => {
  it("is served and names the sitemap", async () => {
    const res = await fetch(`${baseUrl}/robots.txt`);
    expect(res.status).toBe(200);
    expect(await res.text()).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
  });
});

describe("/sitemap.xml", () => {
  it("lists only pages that load", async () => {
    const res = await fetch(`${baseUrl}/sitemap.xml`);
    expect(res.status).toBe(200);
    const urls = [...(await res.text()).matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, url]) => url);
    expect(urls.length).toBeGreaterThan(2);
    for (const url of urls) expect((await fetch(url.replace(siteUrl, baseUrl))).status, url).toBe(200);
  });
});
