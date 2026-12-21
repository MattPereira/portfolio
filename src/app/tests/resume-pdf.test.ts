import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { extractText, getDocumentProxy, getMeta } from "unpdf";
import { beforeAll, describe, expect, it } from "vitest";
import { credentials } from "@/content/credentials";
import { resume } from "@/content/resume";
import { parseInlineLinks } from "@/lib/inline-links";
import { resumeMarkdown } from "@/lib/llms-txt";

const singleSpaced = (text: string) => text.replace(/\s+/g, " ").trim();

const plainText = (markdown: string) =>
  singleSpaced(
    parseInlineLinks(markdown)
      .map(({ text }) => text)
      .join(""),
  );

describe("the committed /resume.pdf", () => {
  let pdf: Awaited<ReturnType<typeof getDocumentProxy>>;
  let text: string;

  beforeAll(async () => {
    pdf = await getDocumentProxy(new Uint8Array(await readFile("public/resume.pdf")));
    text = singleSpaced((await extractText(pdf, { mergePages: true })).text);
  });

  it("is exactly one page", () => {
    expect(pdf.numPages).toBe(1);
  });

  it.each(["Experience", "Projects", "Skills", "Education"])("extracts the %s heading as one word", heading => {
    expect(text).toMatch(new RegExp(`\\b${heading}\\b`, "i"));
  });

  it("contains every Resume Bullet unbroken", () => {
    const bullets = [
      ...resume.experience.flatMap(({ bullets }) => bullets),
      ...resume.projects.flatMap(({ bullets }) => bullets),
      ...resume.skills,
      ...credentials.flatMap(({ bullets }) => bullets),
    ];
    expect(bullets.map(plainText).filter(bullet => !text.includes(bullet))).toEqual([]);
  });

  it("was rendered from the current Resume (else run `pnpm resume pdf`)", async () => {
    const { info } = await getMeta(pdf);
    expect(info.Custom?.get("MarkdownTwinSha256")).toBe(createHash("sha256").update(resumeMarkdown()).digest("hex"));
  });
});
