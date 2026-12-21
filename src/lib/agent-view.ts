import { parseInlineLinks, type InlineSegment } from "@/lib/inline-links";

export interface MarkdownLine {
  segments: InlineSegment[];
  heading?: string;
  hangingIndent: number;
}

export function markdownPath(pathname: string): string {
  return pathname === "/" ? "/llms.txt" : `${pathname}.md`;
}

export function pagePath(url: string, siteUrl: string): string | undefined {
  if (url === siteUrl) return "/";
  if (!url.startsWith(`${siteUrl}/`) || !url.endsWith(".md")) return undefined;
  return url.slice(siteUrl.length, -".md".length);
}

export function parseMarkdownLines(markdown: string): MarkdownLine[] {
  return markdown
    .trimEnd()
    .split("\n")
    .map(line => ({
      segments: parseInlineLinks(line),
      heading: line.match(/^#{1,6} (.*)/)?.[1],
      hangingIndent: line.match(/^\s*- /)?.[0].length ?? 0,
    }));
}
