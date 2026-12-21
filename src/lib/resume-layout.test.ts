import { describe, expect, it } from "vitest";
import { resumeContactLines, resumeCredentialLine, resumeProjectLine, resumeRoleLine } from "@/lib/resume-layout";

describe("resumeContactLines", () => {
  it("is one line of location, email, LinkedIn, GitHub and the site, leaving out other socials", () => {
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
      [
        "Springfield",
        { label: "ada@owner.example", url: "mailto:ada@owner.example" },
        { label: "linkedin.com/in/-ada-", url: "https://www.linkedin.com/in/-ada-/" },
        { label: "github.com/owner", url: "https://github.com/owner" },
        { label: "owner.example", url: "https://owner.example" },
      ],
    ]);
  });
});

describe("resumeProjectLine", () => {
  it("is the title, then the project's GitHub repo, then its other links, each labelled with its address and, on screen, its name, then Resume dates", () => {
    expect(resumeProjectLine({ title: "App", repo: "owner/app", start: "2023-05", end: null }, [{ label: "Website", url: "https://www.app.example/" }])).toEqual([
      "App",
      { label: "github.com/owner/app", screenLabel: "GitHub", url: "https://github.com/owner/app" },
      { label: "app.example", screenLabel: "Website", url: "https://www.app.example/" },
      "May 2023 - Present",
    ]);
  });
});

describe("resumeCredentialLine", () => {
  it("is title, institution linked to its site, and Resume dates", () => {
    expect(
      resumeCredentialLine({ title: "BS", institution: "Uni", url: "https://uni.example", start: "2015-09", end: "2019-05" }),
    ).toEqual(["BS", { label: "Uni", url: "https://uni.example" }, "Sep 2015 - May 2019"]);
  });

  it("leaves the institution as text when it has no site", () => {
    expect(resumeCredentialLine({ title: "Cert", institution: "School", url: null, start: "2022-03", end: "2022-03" })).toEqual([
      "Cert",
      "School",
      "Mar 2022",
    ]);
  });
});

describe("resumeRoleLine", () => {
  it("is title, employer, location and Resume dates", () => {
    expect(resumeRoleLine({ title: "Engineer", employer: "Acme", location: "Remote", start: "2024-06", end: null })).toEqual([
      "Engineer",
      "Acme",
      "Remote",
      "Jun 2024 - Present",
    ]);
  });
});
