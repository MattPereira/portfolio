import { describe, expect, it } from "vitest";
import { renderResume } from "../index";
import { sentinels, siteUrl } from "./fixture";
import { resume } from "./resume-fixture";

describe("renderResume", () => {
  it("renders the Resume as Markdown", async () => {
    await expect(renderResume(resume, siteUrl)).toMatchFileSnapshot("./__snapshots__/resume.md");
  });

  it("starts with the Owner's name, so there is no front matter", () => {
    expect(renderResume(resume, siteUrl).startsWith("# Ada Owner")).toBe(true);
  });

  it("leaves out Role and Project Summaries", () => {
    expect(renderResume(resume, siteUrl)).not.toContain(sentinels.resumeBullet);
  });
});
