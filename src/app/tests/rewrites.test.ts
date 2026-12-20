import { getRewrittenUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import nextConfig from "../../../next.config";

const origin = "https://example.com";

async function rewrittenUrl(path: string): Promise<string | null> {
  return getRewrittenUrl(await unstable_getResponseFromNextConfig({ url: `${origin}${path}`, nextConfig }));
}

describe(".md rewrites", () => {
  it("serves a Role's .md from its Markdown route", async () => {
    expect(await rewrittenUrl("/roles/walletbeat.md")).toBe(`${origin}/md/roles/walletbeat`);
  });

  it("serves a Project's .md from its Markdown route", async () => {
    expect(await rewrittenUrl("/projects/open-caddie.md")).toBe(`${origin}/md/projects/open-caddie`);
  });

  it("leaves the HTML Detail Pages alone", async () => {
    expect(await rewrittenUrl("/roles/walletbeat")).toBeNull();
    expect(await rewrittenUrl("/projects/open-caddie")).toBeNull();
  });
});
