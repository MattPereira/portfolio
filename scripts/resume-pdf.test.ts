import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { markdownTwinHash } from "@/lib/resume-pdf-stamp";
import { checkResumePdf, stampMarkdownTwinHash } from "./resume-pdf.ts";

async function pdfStampedWith(hash: string) {
  const pdf = await PDFDocument.create();
  pdf.addPage();
  await stampMarkdownTwinHash(pdf, hash);
  const path = join(await mkdtemp(join(tmpdir(), "resume-pdf-")), "resume.pdf");
  await writeFile(path, await pdf.save());
  return path;
}

describe("checkResumePdf", () => {
  it("passes when the PDF's stamped hash matches the current Markdown Twin", async () => {
    const path = await pdfStampedWith(markdownTwinHash());
    await expect(checkResumePdf(path)).resolves.toBeDefined();
  });

  it("tells the Owner to re-render when the hash is stale", async () => {
    const path = await pdfStampedWith("0".repeat(64));
    await expect(checkResumePdf(path)).rejects.toThrow("run `pnpm resume pdf`");
  });

  it("tells the Owner to re-render when the PDF is unreadable", async () => {
    const path = join(await mkdtemp(join(tmpdir(), "resume-pdf-")), "resume.pdf");
    await writeFile(path, "not a pdf");
    await expect(checkResumePdf(path)).rejects.toThrow("run `pnpm resume pdf`");
  });

  it("tells the Owner to render when there is no PDF", async () => {
    await expect(checkResumePdf(join(tmpdir(), "no-such-resume.pdf"))).rejects.toThrow("run `pnpm resume pdf`");
  });
});
