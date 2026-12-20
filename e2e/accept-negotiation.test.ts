import { describe, expect, inject, it } from "vitest";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { hasDetailPage } from "@/lib/detail-page";

const baseUrl = inject("baseUrl");
const markdownAccept = "text/markdown, text/plain;q=0.5";
const browserAccept = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";

const pages = [
  { path: "/", contentType: "text/plain; charset=utf-8", heading: /^# Matt Pereira\n/ },
  { path: `/roles/${roles.filter(hasDetailPage)[0].slug}`, contentType: "text/markdown; charset=utf-8", heading: /^# / },
  {
    path: `/projects/${projects.filter(hasDetailPage)[0].slug}`,
    contentType: "text/markdown; charset=utf-8",
    heading: /^# /,
  },
];

for (const { path, contentType, heading } of pages) {
  describe(`${path} negotiation`, () => {
    it("serves Markdown for Accept: text/markdown", async () => {
      const res = await fetch(`${baseUrl}${path}`, { headers: { Accept: markdownAccept } });
      expect(res.status).toBe(200);
      expect(res.headers.get("content-type")).toBe(contentType);
      expect(res.headers.get("vary")).toContain("Accept");
      expect(await res.text()).toMatch(heading);
    });

    it("serves HTML for a browser's Accept", async () => {
      const res = await fetch(`${baseUrl}${path}`, { headers: { Accept: browserAccept } });
      expect(res.status).toBe(200);
      expect(res.headers.get("content-type")).toBe("text/html; charset=utf-8");
    });

    it("serves HTML for Accept: */*", async () => {
      const res = await fetch(`${baseUrl}${path}`, { headers: { Accept: "*/*" } });
      expect(res.headers.get("content-type")).toBe("text/html; charset=utf-8");
    });
  });
}
