import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { diffBullets, loadResume, parseResume, runResume } from "./resume.ts";

vi.mock("node:fs/promises", async importOriginal => {
  const actual = await importOriginal<typeof import("node:fs/promises")>();
  return { ...actual, writeFile: vi.fn(actual.writeFile) };
});

const contentDir = fileURLToPath(new URL("./fixtures/content", import.meta.url));

const markdown = String.raw`**EXPERIENCE**  
---
Engineer \| Example Labs \| June 2024 \- Present

* Built [a tool](https://example.com)  

* Improved reliability

Contributor \| Another Org \| Jan 2023 \- May 2024
* Shipped fixes

**PROJECTS**
---
Example App \| [Github](https://github.com/example/app)
* Built an app

**SKILLS**
* TypeScript

**EDUCATION**
Degree \| University \| 2020
* Studied software
`;

afterEach(() => vi.unstubAllGlobals());

describe("Resume parsing", () => {
  it("groups bullets across blank lines, preserving links and unescaping the export", () => {
    const resume = parseResume(markdown);
    expect(resume.roles).toEqual([
      {
        title: "Engineer",
        employer: "Example Labs",
        dates: "June 2024 - Present",
        bullets: ["Built [a tool](https://example.com)", "Improved reliability"],
      },
      { title: "Contributor", employer: "Another Org", dates: "Jan 2023 - May 2024", bullets: ["Shipped fixes"] },
    ]);
    expect(resume.projects).toEqual([
      {
        name: "Example App",
        heading: "Example App | [Github](https://github.com/example/app)",
        bullets: ["Built an app"],
      },
    ]);
  });

  it("accepts Windows line endings", () => {
    expect(parseResume(markdown.replace(/\n/g, "\r\n"))).toEqual(parseResume(markdown));
  });

  it("rejects sign-in pages and missing sections", () => {
    expect(() => parseResume("<html>Sign in</html>")).toThrow("missing EXPERIENCE");
    expect(() => parseResume(markdown.replace("**PROJECTS**", "**WORK**"))).toThrow("missing PROJECTS");
  });

  it("rejects unsupported structure rather than silently dropping content", () => {
    expect(() => parseResume(markdown.replace("* Improved reliability", "Unexpected continuation"))).toThrow("Unrecognized Resume line");
    expect(() => parseResume(markdown.replace("Engineer \\| Example Labs \\| June 2024 \\- Present", "Engineer | Example Labs"))).toThrow("Expected Title | Employer | Dates");
    expect(() => parseResume(markdown.replace("---", "* Orphan"))).toThrow("no entry heading");
  });
});

describe("Resume download", () => {
  it("fetches the configured Google Doc as Markdown and returns parsed entries", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(markdown));
    vi.stubGlobal("fetch", fetchMock);
    expect(await loadResume()).toEqual(parseResume(markdown));
    const [url, options] = fetchMock.mock.calls[0];
    expect(url.hostname).toBe("docs.google.com");
    expect(url.pathname).toMatch(/\/document\/d\/[^/]+\/export$/);
    expect(url.search).toBe("?format=md");
    expect(options.signal).toBeInstanceOf(AbortSignal);
  });

  it("reports download failures", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Forbidden", { status: 403 })));
    await expect(loadResume()).rejects.toThrow("HTTP 403");
  });
});

const acmeMarkdown = markdown.replace("Another Org", "Acme").replace("* Shipped fixes", "* Shipped fixes\n* Fixed critical bugs");

describe("Resume selection", () => {
  const run = (args: string[]) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(acmeMarkdown)));
    return runResume(args, { contentDir, snapshotDir: "unused" });
  };

  it("selects by employer name or by an entry's slug", async () => {
    const byName = await run(["role", "acme"]);
    expect(byName).toMatchObject({ employer: "Acme", bullets: ["Shipped fixes", "Fixed critical bugs"] });
    expect(await run(["role", "Example Labs"])).toMatchObject({ employer: "Example Labs" });
    expect(byName).not.toHaveProperty("resumeDiff");
  });

  it("diffs a re-run's live bullets against its stored resumeBullets", async () => {
    expect(await run(["role", "acme-rerun"])).toMatchObject({
      employer: "Acme",
      resumeDiff: { added: ["Fixed critical bugs"], removed: ["Fixed bugs"] },
    });
  });

  it("gives an existing Project absent from the Resume no bullets", async () => {
    expect(await run(["project", "widget"])).toEqual({
      name: "Widget",
      heading: null,
      bullets: [],
      resumeDiff: { added: [], removed: [] },
    });
  });

  it("rejects an unknown name", async () => {
    await expect(run(["role", "Nobody"])).rejects.toThrow("found 0");
    await expect(run(["project", "Nothing"])).rejects.toThrow("found 0");
  });
});

describe("Resume drift", () => {
  it("reports entries whose stored Resume Bullets differ, and entries on only one side", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(acmeMarkdown)));
    expect(await runResume(["drift"], { contentDir, snapshotDir: "unused" })).toEqual({
      stale: [{ kind: "role", slug: "acme-rerun", added: ["Fixed critical bugs"], removed: ["Fixed bugs"] }],
      notInPortfolio: [
        { kind: "role", name: "Example Labs" },
        { kind: "project", name: "Example App" },
      ],
      notInResume: [{ kind: "project", slug: "widget" }],
    });
  });
});

describe("Bullet diff", () => {
  it("is empty when nothing changed and keeps Markdown text exact", () => {
    expect(diffBullets(["A [b](https://x)"], ["A [b](https://x)"])).toEqual({ added: [], removed: [] });
    expect(diffBullets(["A [b](https://x)"], ["A [b](https://y)"])).toEqual({ added: ["A [b](https://y)"], removed: ["A [b](https://x)"] });
  });
});

describe("Resume Snapshots", () => {
  const pdf = new Uint8Array([37, 80, 68, 70]);
  let snapshotDir: string;

  beforeEach(async () => {
    snapshotDir = await mkdtemp(join(tmpdir(), "snapshots-"));
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 11, 6, 12));
  });
  afterEach(async () => {
    vi.useRealTimers();
    await rm(snapshotDir, { recursive: true, force: true });
  });

  const save = (args: string[], md = markdown) => {
    vi.stubGlobal("fetch", vi.fn(async (url: URL) => new Response(url.search === "?format=pdf" ? pdf : md)));
    return runResume(["save", ...args], { contentDir, snapshotDir });
  };

  it("saves the Resume as Markdown and PDF, named by date and label", async () => {
    expect(await save(["Before removing HoldSight"])).toEqual({
      saved: ["2026-12-06-before-removing-holdsight.md", "2026-12-06-before-removing-holdsight.pdf"],
    });
    expect(await readFile(join(snapshotDir, "2026-12-06-before-removing-holdsight.md"), "utf8")).toBe(markdown);
    expect(new Uint8Array(await readFile(join(snapshotDir, "2026-12-06-before-removing-holdsight.pdf")))).toEqual(pdf);
  });

  it("drops a date from the label, since the name already starts with one", async () => {
    expect(await save(["Resume update 2026-12-06"])).toEqual({
      saved: ["2026-12-06-resume-update.md", "2026-12-06-resume-update.pdf"],
    });
  });

  it("skips saving when the Resume matches the newest Snapshot", async () => {
    await save(["first"]);
    vi.setSystemTime(new Date(2026, 11, 7, 12));
    expect(await save([])).toEqual({ saved: [], unchanged: "2026-12-06-first.md" });
    expect(await readdir(snapshotDir)).toHaveLength(2);
  });

  it("saves a changed Resume, numbering a second Snapshot with the same name", async () => {
    await save([]);
    expect(await save([], markdown.replace("Built an app", "Built a better app"))).toEqual({
      saved: ["2026-12-06-2.md", "2026-12-06-2.pdf"],
    });
  });

  it("compares against the newest date, not an older Snapshot with the same text", async () => {
    await save([]);
    vi.setSystemTime(new Date(2026, 11, 7, 12));
    await save([], markdown.replace("Built an app", "Built a better app"));
    vi.setSystemTime(new Date(2026, 11, 8, 12));
    expect(await save([])).toEqual({ saved: ["2026-12-08.md", "2026-12-08.pdf"] });
  });

  it("compares against the newest Snapshot of the day, not an older one with the same text", async () => {
    await save([]);
    await save([], markdown.replace("Built an app", "Built a better app"));
    expect(await save([])).toEqual({ saved: ["2026-12-06-3.md", "2026-12-06-3.pdf"] });
  });

  it("writes the PDF before the Markdown, so an interrupted save leaves nothing to compare against", async () => {
    const realWriteFile = vi.mocked(writeFile).getMockImplementation()!;
    vi.mocked(writeFile).mockImplementationOnce(realWriteFile).mockRejectedValueOnce(new Error("disk full"));
    await expect(save([])).rejects.toThrow("disk full");
    expect(await readdir(snapshotDir)).toEqual(["2026-12-06.pdf"]);
    expect(await save([])).toEqual({ saved: ["2026-12-06-2.md", "2026-12-06-2.pdf"] });
  });

  it("refuses to save a page that is not the Resume", async () => {
    await expect(save([], "<html>Sign in</html>")).rejects.toThrow("missing EXPERIENCE");
    expect(await readdir(snapshotDir)).toEqual([]);
  });
});
