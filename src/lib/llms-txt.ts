import type { Metadata } from "next";
import { credentials } from "@/content/credentials";
import { hackathonWins } from "@/content/hackathon-wins";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { owner, resumeUrl, siteMetadata, siteUrl, socials } from "@/content/site";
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

/** `/llms.txt` rendered from live content. */
export function llmsIndex(): string {
  return renderIndex(content, siteUrl);
}

/** `/llms-full.txt` rendered from live content. */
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

export function markdownResponse(body: string): Response {
  return new Response(body, { headers: { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" } });
}

/** A Detail Page's discovery links: its `.md` twin, and `/llms.txt` via `rel="describedby"`. */
export function detailPageDiscovery(markdownPath: string): Pick<Metadata, "alternates" | "icons"> {
  return {
    alternates: { types: { "text/markdown": markdownPath } },
    // Metadata has no `<link>` field besides icons; `rel` overrides icons' default `rel="icon"`.
    icons: {
      icon: [...siteMetadata.favicons],
      other: [{ rel: "describedby", url: "/llms.txt", type: "text/plain" }],
    },
  };
}
