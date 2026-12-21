import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resumeMarkdown } from "@/lib/llms-txt";

export const resumePdfHashKey = "ResumeSourceSha256";

const layoutFiles = ["src/components/resume.tsx", "src/lib/resume-layout.ts", "src/app/resume-print.css", "src/app/fonts.ts"];

const readFromRepo = (path: string) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

export function resumePdfHash(read: (path: string) => string = readFromRepo): string {
  const hash = createHash("sha256").update(resumeMarkdown());
  for (const path of layoutFiles) hash.update(`\0${path}\0${read(path)}`);
  return hash.digest("hex");
}
