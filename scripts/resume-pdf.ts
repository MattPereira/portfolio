import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import { PDFDict, PDFDocument, PDFName, PDFString } from "pdf-lib";
import { buildAndServeSite } from "./serve-site.ts";

const root = new URL("../", import.meta.url);
export const resumePdfPath = new URL("public/resume.pdf", root).pathname;
const hashKey = PDFName.of("MarkdownTwinSha256");

let srcResolverRegistered = false;

function resolveSrcLikeNext() {
  if (srcResolverRegistered) return;
  srcResolverRegistered = true;
  const src = new URL("src/", root);
  registerHooks({
    resolve(specifier, context, nextResolve) {
      const aliased = specifier.startsWith("@/") ? new URL(specifier.slice(2), src).href : specifier;
      for (const suffix of ["", ".ts", ".js", "/index.ts"]) {
        try {
          return nextResolve(aliased + suffix, context);
        } catch {}
      }
      return nextResolve(aliased, context);
    },
  });
}

async function markdownTwinHash() {
  resolveSrcLikeNext();
  const { resumeMarkdown } = await import(new URL("src/lib/llms-txt.ts", root).href);
  return createHash("sha256").update(resumeMarkdown()).digest("hex");
}

export function pdfInfo(pdf: PDFDocument) {
  return pdf.context.lookup(pdf.context.trailerInfo.Info, PDFDict);
}

export function stampMarkdownTwinHash(pdf: PDFDocument, hash: string) {
  pdfInfo(pdf).set(hashKey, PDFString.of(hash));
}

async function stampedHash(pdfPath: string) {
  const bytes = await readFile(pdfPath).catch(() => undefined);
  if (!bytes) return undefined;
  const stamp = pdfInfo(await PDFDocument.load(bytes, { updateMetadata: false })).lookup(hashKey);
  return stamp instanceof PDFString ? stamp.decodeText() : undefined;
}

export async function checkResumePdf(pdfPath = resumePdfPath) {
  const [stamped, current] = await Promise.all([stampedHash(pdfPath), markdownTwinHash()]);
  if (stamped !== current) throw new Error(`${pdfPath} doesn't match the Resume: run \`pnpm resume pdf\``);
  return { fresh: pdfPath };
}

export async function renderResumePdf() {
  const { chromium } = await import("playwright");
  const site = await buildAndServeSite();
  try {
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ colorScheme: "light" });
      await page.goto(`${site.baseUrl}/resume`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const printed = await PDFDocument.load(await page.pdf({ preferCSSPageSize: true, printBackground: true }));
      stampMarkdownTwinHash(printed, await markdownTwinHash());
      await writeFile(resumePdfPath, await printed.save());
    } finally {
      await browser.close();
    }
  } finally {
    await site.stop();
  }
  execFileSync("git", ["add", resumePdfPath]);
  return { rendered: resumePdfPath };
}
