import { readFileSync } from "node:fs";
import { describe, expect, inject, it } from "vitest";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { owner } from "@/content/site";
import { hasDetailPage } from "@/lib/detail-page";

const baseUrl = inject("baseUrl");

const collections = [
  { name: "roles", slug: roles.filter(hasDetailPage)[0].slug },
  { name: "projects", slug: projects.filter(hasDetailPage)[0].slug },
];

describe("prerendered Markdown routes", () => {
  const { routes } = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));

  it("prerenders /llms-full.txt static", () => {
    expect(routes["/llms-full.txt"]).toMatchObject({ initialRevalidateSeconds: false });
  });

  it("prerenders every Detail Page's Markdown static", () => {
    for (const entry of roles.filter(hasDetailPage)) {
      expect(routes[`/md/roles/${entry.slug}`]).toMatchObject({ initialRevalidateSeconds: false });
    }
    for (const entry of projects.filter(hasDetailPage)) {
      expect(routes[`/md/projects/${entry.slug}`]).toMatchObject({ initialRevalidateSeconds: false });
    }
  });
});

describe("/llms-full.txt", () => {
  it("is served as text/plain", async () => {
    const res = await fetch(`${baseUrl}/llms-full.txt`);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect((await res.text()).startsWith(`# ${owner.name}\n`)).toBe(true);
  });
});

for (const { name, slug } of collections) {
  describe(`/${name}/<slug>`, () => {
    it("serves Markdown at .md", async () => {
      const res = await fetch(`${baseUrl}/${name}/${slug}.md`);
      expect(res.status).toBe(200);
      expect(res.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
      expect(await res.text()).toMatch(/^# /);
    });

    it("still serves HTML without .md", async () => {
      const res = await fetch(`${baseUrl}/${name}/${slug}`);
      expect(res.status).toBe(200);
      expect(res.headers.get("content-type")).toBe("text/html; charset=utf-8");
    });

    it("404s a .md with no Detail Page", async () => {
      const res = await fetch(`${baseUrl}/${name}/does-not-exist.md`);
      expect(res.status).toBe(404);
    });
  });
}
