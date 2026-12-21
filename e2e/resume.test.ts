import { readFileSync } from "node:fs";
import { describe, expect, inject, it } from "vitest";
import { owner } from "@/content/site";

const baseUrl = inject("baseUrl");

describe("/resume", () => {
  it("serves the Resume as HTML, its sections in the Doc's order", async () => {
    const res = await fetch(`${baseUrl}/resume`);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/html; charset=utf-8");

    const html = await res.text();
    expect(html.replace(/<[^>]+>/g, "")).toContain(owner.location);
    const headings = ["Experience", "Projects", "Skills", "Education"].map(heading => html.indexOf(`>${heading}</h2>`));
    expect(headings.every(index => index !== -1)).toBe(true);
    expect([...headings].sort((a, b) => a - b)).toEqual(headings);
  });

  it("renders a Resume Bullet's inline link as a link", async () => {
    const html = await (await fetch(`${baseUrl}/resume`)).text();
    expect(html).toMatch(/<a [^>]*href="https:\/\/github.com\/balancer\/b-sdk"[^>]*>Balancer SDK<\/a>/);
  });
});

describe("/resume.pdf", () => {
  it("is linked from /resume as a download", async () => {
    const html = await (await fetch(`${baseUrl}/resume`)).text();
    expect(html).toMatch(/<a [^>]*href="\/resume.pdf"[^>]*download/);
  });

  it("serves the committed PDF", async () => {
    const res = await fetch(`${baseUrl}/resume.pdf`);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("application/pdf");
  });
});

describe("/resume.md", () => {
  it("is prerendered static at build", () => {
    const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
    expect(manifest.routes["/md/resume"]).toMatchObject({ initialRevalidateSeconds: false });
  });

  it("serves the Resume's Markdown Twin, starting with the Owner's name", async () => {
    const res = await fetch(`${baseUrl}/resume.md`);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("text/markdown; charset=utf-8");
    expect((await res.text()).startsWith(`# ${owner.name}`)).toBe(true);
  });
});

describe("header", () => {
  it("links its Resume button to /resume", async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    const header = html.slice(html.indexOf("<header"), html.indexOf("</header>"));
    expect(header).toMatch(/<a [^>]*href="\/resume"[^>]*>Resume<\/a>/);
  });
});
