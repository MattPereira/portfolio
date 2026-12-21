import { readFile } from "node:fs/promises";
import { extractText, getDocumentProxy, getMeta } from "unpdf";
import { beforeAll, describe, expect, it } from "vitest";
import { credentials } from "@/content/credentials";
import { resume } from "@/content/resume";
import { siteUrl, socials } from "@/content/site";
import { parseInlineLinks } from "@/lib/inline-links";
import { markdownTwinHash, markdownTwinHashKey } from "@/lib/resume-pdf-stamp";

const singleSpaced = (text: string) => text.replace(/\s+/g, " ").trim();

const plainText = (markdown: string) =>
  singleSpaced(
    parseInlineLinks(markdown)
      .map(({ text }) => text)
      .join(""),
  );

const resumeBullets = [
  ...resume.experience.flatMap(({ bullets }) => bullets),
  ...resume.projects.flatMap(({ bullets }) => bullets),
  ...resume.skills,
  ...credentials.flatMap(({ bullets }) => bullets),
].map(plainText);

describe("the committed /resume.pdf", () => {
  let pdf: Awaited<ReturnType<typeof getDocumentProxy>>;
  let text: string;
  let lines: string[];

  beforeAll(async () => {
    pdf = await getDocumentProxy(new Uint8Array(await readFile("public/resume.pdf")));
    const extracted = (await extractText(pdf, { mergePages: true })).text;
    text = singleSpaced(extracted);
    lines = extracted.split("\n").map(singleSpaced);
  });

  it("is exactly one page", () => {
    expect(pdf.numPages).toBe(1);
  });

  it.each(["EXPERIENCE", "PROJECTS", "SKILLS", "EDUCATION"])("extracts the %s heading as one word on its own line", heading => {
    expect(lines).toContain(heading);
  });

  it("shows the email address and site URL as text in the contact line", () => {
    const contactLines = lines.slice(1, 3).join(" ");
    const email = socials.find(({ id }) => id === "email")!.href.replace(/^mailto:/, "");
    expect(contactLines).toContain(email);
    expect(contactLines).toContain(new URL(siteUrl).host);
  });

  it("contains every Resume Bullet unbroken", () => {
    expect(resumeBullets.filter(bullet => !text.includes(bullet))).toEqual([]);
  });

  it("extracts a text bullet marker before every Resume Bullet", () => {
    expect(resumeBullets.filter(bullet => !text.includes(`• ${bullet}`))).toEqual([]);
  });

  it("was rendered from the current Resume (else run `pnpm resume pdf`)", async () => {
    const { info } = await getMeta(pdf);
    expect(info.Custom?.get(markdownTwinHashKey)).toBe(markdownTwinHash());
  });
});
