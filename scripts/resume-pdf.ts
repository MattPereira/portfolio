import { readFile, writeFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import { PDFDict, PDFDocument, PDFName, PDFString } from "pdf-lib";
import { resumePdfUrl } from "../src/content/site.ts";
import { buildAndServeSite } from "./serve-site.ts";

const root = new URL("../", import.meta.url);
export const resumePdfPath = new URL(`public${resumePdfUrl}`, root).pathname;

const isBareSpecifier = (specifier: string) => !/^(\.{0,2}\/|[a-z][a-z\d+.-]*:)/i.test(specifier);
const notFoundCodes = new Set(["ERR_MODULE_NOT_FOUND", "ERR_UNSUPPORTED_DIR_IMPORT"]);
const isNotFound = (error: unknown) => notFoundCodes.has((error as { code?: string }).code ?? "");

let srcResolverRegistered = false;

function resolveSrcLikeNext() {
  if (srcResolverRegistered) return;
  srcResolverRegistered = true;
  const src = new URL("src/", root);
  registerHooks({
    resolve(specifier, context, nextResolve) {
      const aliased = specifier.startsWith("@/") ? new URL(specifier.slice(2), src).href : specifier;
      for (const suffix of isBareSpecifier(aliased) ? ["", ".js"] : ["", ".ts", ".js", "/index.ts"]) {
        try {
          return nextResolve(aliased + suffix, context);
        } catch (error) {
          if (!isNotFound(error)) throw error;
        }
      }
      return nextResolve(aliased, context);
    },
  });
}

async function resumePdfStamp(): Promise<typeof import("../src/lib/resume-pdf-stamp.ts")> {
  resolveSrcLikeNext();
  return import(new URL("src/lib/resume-pdf-stamp.ts", root).href);
}

export function pdfInfo(pdf: PDFDocument) {
  return pdf.context.lookup(pdf.context.trailerInfo.Info, PDFDict);
}

export async function stampResumePdfHash(pdf: PDFDocument, hash: string) {
  const { resumePdfHashKey } = await resumePdfStamp();
  pdfInfo(pdf).set(PDFName.of(resumePdfHashKey), PDFString.of(hash));
}

async function stampedHash(pdfPath: string) {
  const bytes = await readFile(pdfPath).catch(() => undefined);
  if (!bytes) return undefined;
  const pdf = await PDFDocument.load(bytes, { updateMetadata: false }).catch(() => undefined);
  if (!pdf) return undefined;
  const { resumePdfHashKey } = await resumePdfStamp();
  const stamp = pdfInfo(pdf).lookup(PDFName.of(resumePdfHashKey));
  return stamp instanceof PDFString ? stamp.decodeText() : undefined;
}

export async function checkResumePdf(pdfPath = resumePdfPath) {
  const { resumePdfHash } = await resumePdfStamp();
  if ((await stampedHash(pdfPath)) !== resumePdfHash()) {
    throw new Error(`${pdfPath} doesn't match the Resume and its layout: run \`pnpm resume pdf\``);
  }
  return { fresh: pdfPath };
}

export async function renderResumePdf(pdfPath = resumePdfPath) {
  const { chromium } = await import("playwright");
  const { resumePdfHash } = await resumePdfStamp();
  const site = await buildAndServeSite();
  try {
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage({ colorScheme: "light" });
      await page.emulateMedia({ media: "print" });
      await page.goto(`${site.baseUrl}/resume`, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      const printed = await PDFDocument.load(await page.pdf({ preferCSSPageSize: true, printBackground: true }));
      await stampResumePdfHash(printed, resumePdfHash());
      await writeFile(pdfPath, await printed.save());
    } finally {
      await browser.close();
    }
  } finally {
    await site.stop();
  }
  return { rendered: pdfPath };
}
