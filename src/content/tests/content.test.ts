import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { hackathonWins } from "@/content/hackathon-wins";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { videos } from "@/content/videos";

const contentDir = fileURLToPath(new URL("..", import.meta.url));
const publicDir = fileURLToPath(new URL("../../../public", import.meta.url));

/** Entry files in a per-entry collection folder: everything but its index. */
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

describe("roles", () => {
  it("are ordered newest first, a current Role before any that ended", () => {
    for (const [newer, older] of roles.slice(0, -1).map((role, i) => [role, roles[i + 1]])) {
      expect(newer.start >= older.start).toBe(true);
      if (newer.start === older.start) expect(older.end === null && newer.end !== null).toBe(false);
    }
  });

  it("date with zero-padded YYYY-MM, so they sort as strings", () => {
    for (const { start, end } of roles) {
      expect(start).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
      if (end !== null) expect(end).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
    }
  });
});

describe("single-file collections", () => {
  it.each([
    ["videos", videos],
    ["hackathon wins", hackathonWins],
  ] as const)("%s: slugs are unique", (_, entries) => {
    const slugs = entries.map(entry => entry.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe("images", () => {
  const paths = [
    ...roles.map(role => role.logo.src),
    ...[...projects, ...hackathonWins].flatMap(entry =>
      entry.thumbnail === null ? [] : [entry.thumbnail.light, entry.thumbnail.dark],
    ),
    ...videos.map(video => video.thumbnail),
  ];

  it.each(paths)("%s exists in public/", path => {
    expect(existsSync(`${publicDir}${path}`)).toBe(true);
  });
});
