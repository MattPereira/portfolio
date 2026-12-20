import { describe, expect, it } from "vitest";
import { GET } from "@/app/llms-full.txt/route";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { owner } from "@/content/site";
import { hasDetailPage } from "@/lib/detail-page";

describe("GET /llms-full.txt", () => {
  it("serves the index and every Detail Page as plain text", async () => {
    const response = GET();

    expect(response.headers.get("content-type")).toBe("text/plain; charset=utf-8");
    const body = await response.text();
    expect(body.startsWith(`# ${owner.name}\n`)).toBe(true);
    for (const entry of [...roles, ...projects].filter(hasDetailPage)) {
      expect(body).toContain(`\n# ${entry.title}\n`);
    }
  });
});
