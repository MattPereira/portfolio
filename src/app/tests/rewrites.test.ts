import { getRewrittenUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import nextConfig from "../../../next.config";

const origin = "https://example.com";
const browserAccept = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";

async function rewrittenUrl(path: string, accept?: string): Promise<string | null> {
  return getRewrittenUrl(
    await unstable_getResponseFromNextConfig({
      url: `${origin}${path}`,
      nextConfig,
      headers: accept ? { accept } : {},
    }),
  );
}

describe(".md rewrites", () => {
  it("serves a Role's .md from its Markdown route", async () => {
    expect(await rewrittenUrl("/roles/walletbeat.md")).toBe(`${origin}/md/roles/walletbeat`);
  });

  it("serves a Project's .md from its Markdown route", async () => {
    expect(await rewrittenUrl("/projects/open-caddie.md")).toBe(`${origin}/md/projects/open-caddie`);
  });

  it("serves the Resume's .md from its Markdown route", async () => {
    expect(await rewrittenUrl("/resume.md")).toBe(`${origin}/md/resume`);
  });

  it("leaves the HTML Detail Pages alone", async () => {
    expect(await rewrittenUrl("/roles/walletbeat")).toBeNull();
    expect(await rewrittenUrl("/projects/open-caddie")).toBeNull();
    expect(await rewrittenUrl("/resume")).toBeNull();
  });

  it("still serves a .md when the request also asks for Markdown", async () => {
    expect(await rewrittenUrl("/roles/walletbeat.md", "text/markdown")).toBe(`${origin}/md/roles/walletbeat`);
  });
});

describe("Accept: text/markdown negotiation", () => {
  const markdownAccept = "text/markdown, text/plain;q=0.5";

  it("serves /llms.txt for the home page", async () => {
    expect(await rewrittenUrl("/", markdownAccept)).toBe(`${origin}/llms.txt`);
  });

  it("serves a Role's Markdown for its Detail Page", async () => {
    expect(await rewrittenUrl("/roles/walletbeat", markdownAccept)).toBe(`${origin}/md/roles/walletbeat`);
  });

  it("serves a Project's Markdown for its Detail Page", async () => {
    expect(await rewrittenUrl("/projects/open-caddie", markdownAccept)).toBe(`${origin}/md/projects/open-caddie`);
  });

  it("serves the Resume's Markdown for /resume", async () => {
    expect(await rewrittenUrl("/resume", markdownAccept)).toBe(`${origin}/md/resume`);
  });

  it("leaves browser requests on HTML", async () => {
    for (const path of ["/", "/roles/walletbeat", "/projects/open-caddie", "/resume"]) {
      expect(await rewrittenUrl(path, browserAccept)).toBeNull();
    }
  });
});
