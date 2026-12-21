import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { credentials } from "@/content/credentials";
import { hackathonWins } from "@/content/hackathon-wins";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { sections, siteUrl } from "@/content/site";
import { videos } from "@/content/videos";
import { hasDetailPage } from "@/lib/detail-page";
import { llmsFull, llmsIndex } from "@/lib/llms-txt";

const snapshotsDir = fileURLToPath(new URL("../../../resume/snapshots", import.meta.url));

function resumeContactDetails(): string[] {
  const newest = readdirSync(snapshotsDir).filter(file => file.endsWith(".md")).sort().at(-1)!;
  const header = readFileSync(`${snapshotsDir}/${newest}`, "utf8").split("\n")[1];
  const email = header.match(/mailto:([^)\s]+)/)![1];
  const location = header.split("■").at(-1)!.trim();
  return [email, location];
}

describe("llms.txt from live content: invariants only, since content changes", () => {
  const output = llmsIndex();

  it("links a .md for the Resume and exactly the Roles and Projects with a Detail Page", () => {
    const mdLinks = [...output.matchAll(/\]\(([^)]*\.md)\)/g)].map(([, url]) => url);
    expect(new Set(mdLinks)).toEqual(
      new Set([
        `${siteUrl}/resume.md`,
        ...roles.filter(hasDetailPage).map(({ slug }) => `${siteUrl}/roles/${slug}.md`),
        ...projects.filter(hasDetailPage).map(({ slug }) => `${siteUrl}/projects/${slug}.md`),
      ]),
    );
  });

  it("has the nav's sections as its headings, in nav order", () => {
    const headings = [...output.matchAll(/^## (.*)$/gm)].map(([, heading]) => heading);
    expect(headings).toEqual([...sections.map(({ label }) => label), "Optional"]);
  });

  const full = llmsFull();

  it("links every site page absolutely, under siteUrl", () => {
    const urls = [...full.matchAll(/\]\(([^)]*)\)|<([^>\s]*)>/g)].map(([, inline, angle]) => inline ?? angle);
    expect(urls.every(url => /^https?:\/\//.test(url))).toBe(true);
    const siteLinks = [
      `${siteUrl}/llms-full.txt`,
      ...roles.filter(hasDetailPage).flatMap(({ slug }) => [`${siteUrl}/roles/${slug}`, `${siteUrl}/roles/${slug}.md`]),
      ...projects
        .filter(hasDetailPage)
        .flatMap(({ slug }) => [`${siteUrl}/projects/${slug}`, `${siteUrl}/projects/${slug}.md`]),
    ];
    for (const url of siteLinks) expect(urls).toContain(url);
  });

  it("has no image paths", () => {
    const paths = [
      ...[...roles, ...credentials].map(entry => entry.logo.src),
      ...[...projects, ...hackathonWins].flatMap(entry =>
        entry.thumbnail === null ? [] : [entry.thumbnail.light, entry.thumbnail.dark],
      ),
      ...videos.map(video => video.thumbnail),
    ];
    for (const path of paths) expect(full).not.toContain(path);
    expect(full).not.toMatch(/\.(png|jpe?g|svg|gif|webp)\b/i);
  });

  it("never shows the Resume's email or location", () => {
    const [email, location] = resumeContactDetails();
    expect(email).toContain("@");
    expect(location.length).toBeGreaterThan(0);
    expect(full).not.toContain(email);
    expect(full).not.toContain(location);
  });
});
