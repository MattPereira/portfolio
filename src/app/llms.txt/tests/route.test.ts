import { describe, expect, it } from "vitest";
import { GET } from "@/app/llms.txt/route";
import { owner, siteUrl } from "@/content/site";

describe("GET /llms.txt", () => {
  it("serves the index as plain text", async () => {
    const response = GET();

    expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    expect(response.headers.get("vary")).toBe("Accept");
    const body = await response.text();
    expect(body.startsWith(`# ${owner.name}\n`)).toBe(true);
    expect(body).toContain(`${siteUrl}/llms-full.txt`);
  });
});
