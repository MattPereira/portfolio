import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { diffBullets, runResume } from "./resume.ts";

const contentDir = fileURLToPath(new URL("./fixtures/content", import.meta.url));
const run = (args: string[]) => runResume(args, { contentDir });

describe("Resume listing", () => {
  it("lists every Resume entry with its Resume Bullets, Markdown links intact", async () => {
    expect(await run([])).toEqual({
      roles: [
        { slug: "example-labs", employer: "Example Labs", bullets: ["Built [a tool](https://example.com)", "Improved reliability"] },
        { slug: "acme-rerun", employer: "Acme", bullets: ["Shipped fixes", "Fixed critical bugs"] },
      ],
      projects: [
        { slug: "example-app", name: "Example App", bullets: ["Built an app"] },
        { slug: "widget", name: "Widget", bullets: [] },
      ],
    });
  });
});

describe("Resume selection", () => {
  it("selects by slug or by employer name", async () => {
    expect(await run(["role", "example-labs"])).toMatchObject({ employer: "Example Labs", bullets: ["Built [a tool](https://example.com)", "Improved reliability"] });
    expect(await run(["role", "example labs"])).toMatchObject({ slug: "example-labs" });
    expect(await run(["project", "Example App"])).toMatchObject({ slug: "example-app", bullets: ["Built an app"] });
  });

  it("diffs an entry's Resume Bullets against its stored resumeBullets", async () => {
    expect(await run(["role", "acme-rerun"])).toMatchObject({
      employer: "Acme",
      resumeDiff: { added: ["Fixed critical bugs"], removed: ["Fixed bugs"] },
    });
  });

  it("gives an existing Role absent from the Resume no bullets", async () => {
    expect(await run(["role", "acme"])).toEqual({ slug: "acme", employer: "Acme", bullets: [] });
  });

  it("rejects an unknown name and bad usage", async () => {
    await expect(run(["role", "Nobody"])).rejects.toThrow('No role "Nobody"');
    await expect(run(["project", "Nothing"])).rejects.toThrow('No project "Nothing"');
    await expect(run(["save", "label"])).rejects.toThrow("Usage");
  });
});

describe("Resume drift", () => {
  it("reports entries whose stored Resume Bullets differ, and entries on only one side", async () => {
    expect(await run(["drift"])).toEqual({
      stale: [{ kind: "role", slug: "acme-rerun", added: ["Fixed critical bugs"], removed: ["Fixed bugs"] }],
      notInPortfolio: [
        { kind: "role", name: "Example Labs" },
        { kind: "project", name: "Example App" },
      ],
      notInResume: [{ kind: "role", slug: "acme" }],
    });
  });
});

describe("Bullet diff", () => {
  it("is empty when nothing changed and keeps Markdown text exact", () => {
    expect(diffBullets(["A [b](https://x)"], ["A [b](https://x)"])).toEqual({ added: [], removed: [] });
    expect(diffBullets(["A [b](https://x)"], ["A [b](https://y)"])).toEqual({ added: ["A [b](https://y)"], removed: ["A [b](https://x)"] });
  });
});
