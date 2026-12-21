import { readFile } from "node:fs/promises";
import { PDFDict, PDFDocument, PDFName } from "pdf-lib";
import { extractText, getDocumentProxy, getMeta } from "unpdf";
import { beforeAll, describe, expect, it } from "vitest";
import { credentials } from "@/content/credentials";
import { resume } from "@/content/resume";
import { owner, resumePdfUrl } from "@/content/site";
import { parseInlineLinks } from "@/lib/inline-links";
import { resumePdfHash, resumePdfHashKey } from "@/lib/resume-pdf-stamp";

const singleSpaced = (text: string) => text.replace(/\s+/g, " ").trim();

const plainText = (markdown: string) =>
  singleSpaced(
    parseInlineLinks(markdown)
      .map(({ text }) => text)
      .join(""),
  );

const bulletedLines = [
  ...resume.experience.flatMap(({ bullets }) => bullets),
  ...resume.projects.flatMap(({ bullets }) => bullets),
  ...resume.skills,
  ...credentials.flatMap(({ bullets }) => bullets),
].map(plainText);

describe("the committed /resume.pdf", () => {
  let bytes: Uint8Array;
  let pdf: Awaited<ReturnType<typeof getDocumentProxy>>;
  let text: string;
  let lines: string[];

  beforeAll(async () => {
    bytes = new Uint8Array(await readFile(`public${resumePdfUrl}`));
    pdf = await getDocumentProxy(bytes.slice());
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

  it("extracts the name alone on the first line, so parsers don't glue a title onto it", () => {
    expect(lines[0]).toBe(owner.name);
  });

  it("extracts the contact block as one line: location, email, LinkedIn, GitHub and the site", () => {
    expect(lines[1]).toBe(
      "San Francisco Bay Area | mattpereira.dev@gmail.com | linkedin.com/in/-matt-pereira- | github.com/MattPereira | mattpereira.vercel.app",
    );
  });

  it("embeds no Type 3 fonts, which some ATS parsers can't extract (Chromium emits them for variable fonts)", async () => {
    const doc = await PDFDocument.load(bytes, { updateMetadata: false });
    const fontSubtypes = doc.context
      .enumerateIndirectObjects()
      .map(([, object]) => object)
      .filter((object): object is PDFDict => object instanceof PDFDict && object.get(PDFName.of("Type")) === PDFName.of("Font"))
      .map(font => font.get(PDFName.of("Subtype"))?.toString());
    expect(fontSubtypes.length).toBeGreaterThan(0);
    expect(fontSubtypes).not.toContain("/Type3");
  });

  it("contains every bulleted line unbroken", () => {
    expect(bulletedLines.filter(bullet => !text.includes(bullet))).toEqual([]);
  });

  it("extracts a text bullet marker before every bulleted line", () => {
    expect(bulletedLines.filter(bullet => !text.includes(`• ${bullet}`))).toEqual([]);
  });

  it("was rendered from the current Resume and its layout (else run `pnpm resume pdf`)", async () => {
    const { info } = await getMeta(pdf);
    expect(info.Custom?.get(resumePdfHashKey)).toBe(resumePdfHash());
  });
});
