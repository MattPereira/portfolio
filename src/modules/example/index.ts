import { slugify } from "./lib/impl";

export function toAnchor(heading: string): string {
  return `#${slugify(heading)}`;
}
