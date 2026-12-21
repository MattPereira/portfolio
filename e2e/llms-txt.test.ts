import { readFileSync } from "node:fs";
import { describe, expect, inject, it } from "vitest";
import { owner, siteUrl } from "@/content/site";

const baseUrl = inject("baseUrl");

describe("/llms.txt", () => {
  it("is prerendered static at build", () => {
    const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
    expect(manifest.routes["/llms.txt"]).toMatchObject({ initialRevalidateSeconds: false });
  });

  it("is served as text/plain", async () => {
    const res = await fetch(`${baseUrl}/llms.txt`);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect((await res.text()).startsWith(`# ${owner.name}\n`)).toBe(true);
  });

  it("lists the Resume's Markdown Twin", async () => {
    expect(await (await fetch(`${baseUrl}/llms.txt`)).text()).toContain(`(${siteUrl}/resume.md)`);
  });
});
