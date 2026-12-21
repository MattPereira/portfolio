export type InlineSegment = { text: string; url?: string };

const linkPattern = /\[((?:[^[\]]|\[[^[\]]*\])+)\]\(([^)\s]+)\)/g;

export function parseInlineLinks(markdown: string): InlineSegment[] {
  const segments: InlineSegment[] = [];
  let index = 0;
  for (const match of markdown.matchAll(linkPattern)) {
    if (match.index > index) segments.push({ text: markdown.slice(index, match.index) });
    segments.push({ text: match[1], url: match[2] });
    index = match.index + match[0].length;
  }
  if (index < markdown.length) segments.push({ text: markdown.slice(index) });
  return segments;
}
