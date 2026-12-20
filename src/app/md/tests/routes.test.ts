import { describe, expect, it } from "vitest";
import * as projectRoute from "@/app/md/projects/[slug]/route";
import * as roleRoute from "@/app/md/roles/[slug]/route";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { siteUrl } from "@/content/site";
import { hasDetailPage } from "@/lib/detail-page";

const collections = [
  { name: "roles", route: roleRoute, entries: roles },
  { name: "projects", route: projectRoute, entries: projects },
] as const;

for (const { name, route, entries } of collections) {
  describe(`GET /md/${name}/[slug]`, () => {
    const withDetailPage = entries.filter(hasDetailPage);

    it("prerenders exactly the entries with a Detail Page, and 404s the rest", () => {
      expect(route.generateStaticParams()).toEqual(withDetailPage.map(({ slug }) => ({ slug })));
      expect(route.dynamic).toBe("force-static");
      expect(route.dynamicParams).toBe(false);
    });

    it("serves the entry's Detail Page as Markdown", async () => {
      const entry = withDetailPage[0];
      const response = await route.GET(new Request(`${siteUrl}/md/${name}/${entry.slug}`), {
        params: Promise.resolve({ slug: entry.slug }),
      });

      expect(response.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
      expect(response.headers.get("vary")).toBe("Accept");
      const body = await response.text();
      expect(body.startsWith(`# ${entry.title}\n`)).toBe(true);
      expect(body).toContain(`<${siteUrl}/${name}/${entry.slug}>`);
      expect(body).toContain(entry.detail.lede);
    });
  });
}
