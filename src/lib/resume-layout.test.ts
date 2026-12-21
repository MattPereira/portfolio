import { describe, expect, it } from "vitest";
import { resumeContacts, resumeProjectLinks, resumeRoleLine } from "@/lib/resume-layout";

describe("resumeContacts", () => {
  it("shows each contact's address as its text, then the site", () => {
    expect(
      resumeContacts(
        [
          { href: "https://github.com/owner" },
          { href: "https://www.linkedin.com/in/-ada-/" },
          { href: "mailto:ada@owner.example" },
        ],
        "https://owner.example",
      ),
    ).toEqual([
      { label: "github.com/owner", url: "https://github.com/owner" },
      { label: "linkedin.com/in/-ada-", url: "https://www.linkedin.com/in/-ada-/" },
      { label: "ada@owner.example", url: "mailto:ada@owner.example" },
      { label: "owner.example", url: "https://owner.example" },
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
