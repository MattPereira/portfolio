import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { siteUrl } from "@/content/site";
import { hasDetailPage } from "@/lib/detail-page";

describe("robots.txt", () => {
  it("allows every crawler and points at the sitemap", () => {
    expect(robots()).toEqual({ rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` });
  });
});

describe("sitemap.xml", () => {
  it("lists the landing page, the Resume and every Detail Page, without Markdown Twins or the PDF", () => {
    expect(sitemap().map(({ url }) => url)).toEqual([
      siteUrl,
      `${siteUrl}/resume`,
      ...roles.filter(hasDetailPage).map(({ slug }) => `${siteUrl}/roles/${slug}`),
      ...projects.filter(hasDetailPage).map(({ slug }) => `${siteUrl}/projects/${slug}`),
    ]);
  });
});
