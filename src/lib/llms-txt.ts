import { credentials } from "@/content/credentials";
import { resume } from "@/content/resume";
import { jobSearch } from "@/content/job-search";
import { hackathonWins } from "@/content/hackathon-wins";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { owner, resumePdfUrl, sections, siteUrl, socials } from "@/content/site";
import { videos, videosPlaylistUrl } from "@/content/videos";
import { findDetailPageEntry } from "@/lib/detail-page";
import { renderEntry, renderFull, renderIndex, renderResume, type IndexContent } from "@/modules/llms-txt";

const content: IndexContent = {
  sections,
  owner,
  resumePdfUrl,
  socials,
  jobSearch,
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

export function roleMarkdown(slug: string): string {
  return renderEntry({ kind: "role", role: findDetailPageEntry(roles, slug) }, siteUrl);
}

export function projectMarkdown(slug: string): string {
  return renderEntry({ kind: "project", project: findDetailPageEntry(projects, slug) }, siteUrl);
}

export function resumeMarkdown(): string {
  return renderResume({ ...resume, owner, socials, credentials }, siteUrl);
}
