import { formatDates } from "./dates";
import type { CodeArtifactInput, DetailInput, EntryInput, HighlightInput } from "./types";

const kindLabels: Record<CodeArtifactInput["kind"], string> = { pr: "PR", repo: "Repo", commit: "Commit" };

function artifactLine({ kind, title, repo, url }: CodeArtifactInput): string {
  return `- [${title}](${url}) (${kindLabels[kind]}, ${repo})`;
}

function highlightBlock({ heading, body, artifacts }: HighlightInput): string {
  return [`#### ${heading}`, "", body, ...(artifacts.length > 0 ? ["", ...artifacts.map(artifactLine)] : [])].join("\n");
}

function render(title: string, facts: string[], detail: DetailInput): string {
  const links = detail.links.map(({ label, url }) => `[${label}](${url})`).join(" · ");
  const blocks = [
    `# ${title}`,
    detail.subtitle,
    [...facts, ...(links === "" ? [] : [`- **Links:** ${links}`])].join("\n"),
    detail.lede,
    `- **Stack:** ${detail.stack.join(" · ")}`,
    ...(detail.highlights.length > 0 ? ["## Highlights", ...detail.highlights.map(highlightBlock)] : []),
  ];
  return `${blocks.join("\n\n")}\n`;
}

/** A Detail Page as Markdown, in the page's own field order. */
export function renderEntryMarkdown(entry: EntryInput, siteUrl: string): string {
  if (entry.kind === "role") {
    const { role } = entry;
    return render(
      role.title,
      [`- **Dates:** ${formatDates(role)}`, `- **Page:** <${siteUrl}/roles/${role.slug}>`],
      role.detail,
    );
  }
  const { project } = entry;
  return render(project.title, [`- **Page:** <${siteUrl}/projects/${project.slug}>`], project.detail);
}
