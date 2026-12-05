import { afterEach, describe, expect, it, vi } from "vitest";
import { loadResume, parseResume } from "./resume.ts";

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
