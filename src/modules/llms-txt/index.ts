import { renderDetailPageMarkdown } from "./lib/markdown-twin";
import { detailPages } from "./lib/detail-pages";
import { renderIndexMarkdown } from "./lib/index-page";
import type { DetailPageInput, IndexContent } from "./lib/types";

export { markdownTwinPath } from "./lib/detail-pages";
export type {
  CodeArtifactInput,
  CredentialInput,
  DateRangeInput,
  DetailInput,
  DetailPageInput,
  HackathonWinInput,
  HighlightInput,
  IndexContent,
  LinkInput,
  ProjectInput,
  RoleInput,
  VideoInput,
} from "./lib/types";

/**
 * `/llms.txt`: the landing page as Markdown, per llmstxt.org. Roles and Projects
 * with a Detail Page link to their absolute Markdown Twin; everything else is inline.
 * Deterministic: the same content always renders the same bytes.
 */
export function renderIndex(content: IndexContent, siteUrl: string): string {
  return renderIndexMarkdown(content, siteUrl);
}

export function renderEntry(detailPage: DetailPageInput, siteUrl: string): string {
  return renderDetailPageMarkdown(detailPage, siteUrl);
}

export function renderFull(content: IndexContent, siteUrl: string): string {
  return [renderIndex(content, siteUrl), ...detailPages(content).map(page => renderEntry(page, siteUrl))].join("\n");
}
