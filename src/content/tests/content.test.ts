import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { credentials } from "@/content/credentials";
import { hackathonWins } from "@/content/hackathon-wins";
import { projects } from "@/content/projects";
import { resume } from "@/content/resume";
import { roles } from "@/content/roles";
import { owner } from "@/content/site";
import { videos } from "@/content/videos";
import type { DateRange } from "@/content/types";
import { hasDetailPage } from "@/lib/detail-page";

const contentDir = fileURLToPath(new URL("..", import.meta.url));
const publicDir = fileURLToPath(new URL("../../../public", import.meta.url));

function entryFilenames(collection: string): string[] {
  return readdirSync(`${contentDir}/${collection}`)
    .filter(file => file.endsWith(".ts") && file !== "index.ts")
    .map(file => file.replace(/\.ts$/, ""))
    .sort();
}

describe("per-entry collections", () => {
  it.each([
    ["roles", roles],
    ["projects", projects],
  ] as const)("%s: every file is indexed under a slug equal to its filename", (collection, entries) => {
    const slugs = entries.map(entry => entry.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect([...slugs].sort()).toEqual(entryFilenames(collection));
  });
});

function isNewestFirst(newer: DateRange, older: DateRange): boolean {
  if (newer.start !== older.start) return newer.start > older.start;
  if (newer.end === null) return true;
  return older.end !== null && newer.end >= older.end;
}

describe.each([
  ["roles", roles],
  ["credentials", credentials],
] as const)("%s", (_, entries: readonly DateRange[]) => {
  it("are ordered newest first, an ongoing entry before any that ended", () => {
    for (const [newer, older] of entries.slice(0, -1).map((entry, i) => [entry, entries[i + 1]])) {
      expect(isNewestFirst(newer, older)).toBe(true);
    }
  });
});

describe.each([
  ["roles", roles],
  ["projects", projects],
  ["credentials", credentials],
] as const)("%s", (_, entries: readonly DateRange[]) => {
  it("date with zero-padded YYYY-MM, so they sort as strings", () => {
    for (const { start, end } of entries) {
      expect(start).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      if (end !== null) expect(end).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
    }
  });
});

describe("roles", () => {
  it("back every Code Artifact with one of their repos", () => {
    for (const role of roles.filter(hasDetailPage)) {
      for (const { repo } of role.detail.highlights.flatMap(highlight => highlight.artifacts)) {
        expect(role.repos, role.slug).toContain(repo);
      }
    }
  });
});

describe("single-file collections", () => {
  it.each([
    ["credentials", credentials],
    ["videos", videos],
    ["hackathon wins", hackathonWins],
  ] as const)("%s: slugs are unique", (_, entries) => {
    const slugs = entries.map(entry => entry.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("images", () => {
  const paths = [
    ...[...roles, ...credentials].map(entry => entry.logo.src),
    ...[...projects, ...hackathonWins].flatMap(entry =>
      entry.thumbnail === null ? [] : [entry.thumbnail.light, entry.thumbnail.dark],
    ),
    ...videos.map(video => video.thumbnail),
  ];

  it.each(paths)("%s exists in public/", path => {
    expect(existsSync(`${publicDir}${path}`)).toBe(true);
  });
});

describe("Detail Page predicate", () => {
  const role = roles[0];
  const project = projects[0];
  const detail = {
    subtitle: "Subtitle",
    links: [],
    lede: "Lede.",
    stack: [],
    highlights: [],
    resumeBullets: [],
  };

  it("is false for an entry without Detail fields", () => {
    expect(hasDetailPage({ ...role, detail: undefined })).toBe(false);
    expect(hasDetailPage({ ...project, detail: undefined })).toBe(false);
  });

  it("is true for an entry with Detail fields", () => {
    expect(hasDetailPage({ ...role, detail })).toBe(true);
    expect(hasDetailPage({ ...project, detail })).toBe(true);
  });
});

function wordCount(text: string): number {
  return text.trim().split(/\s+/).length;
}

describe("Detail Pages", () => {
  const withDetail = [...roles, ...projects].filter(hasDetailPage).map(entry => [entry.slug, entry] as const);

  it.each(withDetail)("%s: has 3–6 Highlights", (_, { detail }) => {
    expect(detail.highlights.length).toBeGreaterThanOrEqual(3);
    expect(detail.highlights.length).toBeLessThanOrEqual(6);
  });

  it.each(withDetail)("%s: has 1–3 Code Artifacts per Highlight", (_, { detail }) => {
    for (const { artifacts } of detail.highlights) {
      expect(artifacts.length).toBeGreaterThanOrEqual(1);
      expect(artifacts.length).toBeLessThanOrEqual(3);
    }
  });

  it.each(withDetail)("%s: keeps to the word caps", (slug, { summary, detail }) => {
    const defaultSummaryCap = roles.some(role => role.slug === slug) ? 15 : 25;
    const summaryCap = slug === "open-caddie" ? 30 : defaultSummaryCap;
    expect(wordCount(summary)).toBeLessThanOrEqual(summaryCap);
    expect(wordCount(detail.lede)).toBeLessThanOrEqual(50);
    for (const { heading, body } of detail.highlights) {
      expect(wordCount(heading), heading).toBeLessThanOrEqual(8);
      expect(wordCount(body), heading).toBeLessThanOrEqual(60);
    }
  });
});

const nonAsciiTypography = /[\u2018\u2019\u201C\u201D\u2013\u2014\u00A0\u202F\u200B\u200C\u2060\uFEFF]|\u200D/;

describe("Resume", () => {
  const roleAndProjectBullets = [...resume.experience, ...resume.projects].flatMap(entry => entry.bullets);
  const credentialBullets = credentials.flatMap(credential => credential.bullets);
  const printedText = [
    owner.name,
    owner.headline,
    owner.location,
    resume.summary,
    ...resume.experience.flatMap(({ role, bullets }) => [role.title, role.employer, role.location, ...bullets]),
    ...resume.projects.flatMap(({ project, links, bullets }) => [project.title, ...links.map(link => link.label), ...bullets]),
    ...resume.skills,
    ...credentials.flatMap(credential => [credential.title, credential.institution, ...credential.bullets]),
  ];

  it("references only indexed Roles and Projects, each at most once", () => {
    for (const { role } of resume.experience) expect(roles).toContain(role);
    for (const { project } of resume.projects) expect(projects).toContain(project);
    expect(new Set(resume.experience.map(({ role }) => role)).size).toBe(resume.experience.length);
    expect(new Set(resume.projects.map(({ project }) => project)).size).toBe(resume.projects.length);
  });

  it.each(printedText)("%s: uses ASCII punctuation and plain spaces", text => {
    expect(text).not.toMatch(nonAsciiTypography);
  });

  it.each([...roleAndProjectBullets, ...credentialBullets])("%s: has no trailing period", bullet => {
    expect(bullet).not.toMatch(/\.$/);
  });
});
