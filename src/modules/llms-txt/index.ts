import { renderIndexMarkdown } from "./lib/index-page";
import type { IndexContent } from "./lib/types";

export type {
  CredentialInput,
  DateRangeInput,
  HackathonWinInput,
  IndexContent,
  LinkInput,
  ProjectInput,
  RoleInput,
  VideoInput,
} from "./lib/types";

/**
 * `/llms.txt`: the landing page as Markdown, per llmstxt.org. Roles and Projects
 * with a Detail Page link to their absolute `.md`; everything else is inline.
 * Deterministic: the same content always renders the same bytes.
 */
export function renderIndex(content: IndexContent, siteUrl: string): string {
  return renderIndexMarkdown(content, siteUrl);
}
