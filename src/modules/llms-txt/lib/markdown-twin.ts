import { formatDates } from "@/lib/dates";
import { detailPagePath } from "./detail-pages";
import type { CodeArtifactInput, DetailInput, DetailPageInput, HighlightInput } from "./types";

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
    ...detail.highlights.map(highlightBlock),
  ];
  return `${blocks.join("\n\n")}\n`;
}

/** A Detail Page as Markdown, in the page's own field order. */
export function renderDetailPageMarkdown(detailPage: DetailPageInput, siteUrl: string): string {
  if (detailPage.kind === "role") {
    const { role } = detailPage;
    return render(
      role.title,
      [`- **Dates:** ${formatDates(role)}`, `- **Page:** <${siteUrl}${detailPagePath("role", role.slug)}>`],
      role.detail,
    );
  }
  const { project } = detailPage;
  return render(project.title, [`- **Page:** <${siteUrl}${detailPagePath("project", project.slug)}>`], project.detail);
}
