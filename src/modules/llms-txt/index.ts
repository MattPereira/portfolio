import { renderEntryMarkdown } from "./lib/entry-page";
import { renderIndexMarkdown } from "./lib/index-page";
import type { EntryInput, IndexContent } from "./lib/types";

export type {
  CodeArtifactInput,
  CredentialInput,
  DateRangeInput,
  DetailInput,
  EntryInput,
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
 * with a Detail Page link to their absolute `.md`; everything else is inline.
 * Deterministic: the same content always renders the same bytes.
 */
export function renderIndex(content: IndexContent, siteUrl: string): string {
  return renderIndexMarkdown(content, siteUrl);
}

/** `/roles/<slug>.md` or `/projects/<slug>.md`: one Detail Page as Markdown. */
export function renderEntry(entry: EntryInput, siteUrl: string): string {
  return renderEntryMarkdown(entry, siteUrl);
}

/** `/llms-full.txt`: the index, then every Role and Project with a Detail Page, in site order. */
export function renderFull(content: IndexContent, siteUrl: string): string {
  const entries: EntryInput[] = [
    ...content.roles.flatMap(role => (role.detail === undefined ? [] : [{ kind: "role" as const, role: { ...role, detail: role.detail } }])),
    ...content.projects.flatMap(project =>
      project.detail === undefined ? [] : [{ kind: "project" as const, project: { ...project, detail: project.detail } }],
    ),
  ];
  return [renderIndex(content, siteUrl), ...entries.map(entry => renderEntry(entry, siteUrl))].join("\n");
}
