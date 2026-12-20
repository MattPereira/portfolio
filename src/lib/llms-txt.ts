import { credentials } from "@/content/credentials";
import { hackathonWins } from "@/content/hackathon-wins";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { owner, resumeUrl, siteUrl, socials } from "@/content/site";
import { videos, videosPlaylistUrl } from "@/content/videos";
import { findDetailPageEntry } from "@/lib/detail-page";
import { renderEntry, renderFull, renderIndex, type IndexContent } from "@/modules/llms-txt";

const content: IndexContent = {
  owner,
  socials,
  resumeUrl,
  roles,
  projects,
  videos,
  videosPlaylistUrl,
  hackathonWins,
  credentials,
};

export function llmsIndex(): string {
  return renderIndex(content, siteUrl);
}

export function llmsFull(): string {
  return renderFull(content, siteUrl);
}

/** `/roles/<slug>.md`; 404s when the Role has no Detail Page. */
export function roleMarkdown(slug: string): string {
  return renderEntry({ kind: "role", role: findDetailPageEntry(roles, slug) }, siteUrl);
}

/** `/projects/<slug>.md`; 404s when the Project has no Detail Page. */
export function projectMarkdown(slug: string): string {
  return renderEntry({ kind: "project", project: findDetailPageEntry(projects, slug) }, siteUrl);
}
