import { createHash } from "node:crypto";
import { resumeMarkdown } from "@/lib/llms-txt";

export const markdownTwinHashKey = "MarkdownTwinSha256";

export function markdownTwinHash(): string {
  return createHash("sha256").update(resumeMarkdown()).digest("hex");
}
