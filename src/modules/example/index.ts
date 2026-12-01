import { slugify } from "./lib/impl";

/** Turns a heading into a URL fragment, e.g. "Hackathon Wins" → "#hackathon-wins". */
export function toAnchor(heading: string): string {
  return `#${slugify(heading)}`;
}
