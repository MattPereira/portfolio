import { resumeMarkdown } from "@/lib/llms-txt";
import { textResponse } from "@/lib/text-response";

export const dynamic = "force-static";

export function GET(): Response {
  return textResponse(resumeMarkdown(), "text/markdown");
}
