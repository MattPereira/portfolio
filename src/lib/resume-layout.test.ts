import { describe, expect, it } from "vitest";
import { resumeContactLines, resumeProjectLinks, resumeRoleLine } from "@/lib/resume-layout";

describe("resumeContactLines", () => {
  it("puts location and email on the first line, then GitHub, LinkedIn and the site, leaving out other socials", () => {
    expect(
      resumeContactLines(
        "Springfield",
        [
          { id: "github", href: "https://github.com/owner" },
          { id: "twitter", href: "https://x.com/owner" },
          { id: "telegram", href: "https://t.me/owner" },
          { id: "linkedin", href: "https://www.linkedin.com/in/-ada-/" },
          { id: "email", href: "mailto:ada@owner.example" },
        ],
        "https://owner.example",
      ),
    ).toEqual([
      ["Springfield", { label: "ada@owner.example", url: "mailto:ada@owner.example" }],
      [
        { label: "github.com/owner", url: "https://github.com/owner" },
        { label: "linkedin.com/in/-ada-", url: "https://www.linkedin.com/in/-ada-/" },
        { label: "owner.example", url: "https://owner.example" },
      ],
    ]);
  });
});

describe("resumeProjectLinks", () => {
  it("leads with the project's GitHub repo", () => {
    expect(resumeProjectLinks("owner/app", [{ label: "Website", url: "https://app.example" }])).toEqual([
      { label: "GitHub", url: "https://github.com/owner/app" },
      { label: "Website", url: "https://app.example" },
    ]);
  });
});

describe("resumeRoleLine", () => {
  it("is title, employer and Resume dates", () => {
    expect(resumeRoleLine({ title: "Engineer", employer: "Acme", start: "2024-06", end: null })).toEqual([
      "Engineer",
      "Acme",
      "Jun 2024 - Present",
    ]);
  });
});
