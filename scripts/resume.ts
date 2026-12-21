import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Project, Role } from "../src/content/types.ts";
import { defaultOptions, loadEntry, type Options } from "./entries.ts";
import { checkResumePdf, renderResumePdf } from "./resume-pdf.ts";

const resumeDocUrl =
  "https://docs.google.com/document/d/1GAvP7iTx6E8Cr7cIe9kg5amQnEYF6r8WjV8-FUUTBrk/edit?usp=sharing";

export function parseResume(markdown: string) {
  const lines = markdown.replace(/\\([|-])/g, "$1").split(/\r?\n/).map(line => line.trimEnd());

  function section(name: string) {
    const start = lines.findIndex(line => line.trim() === `**${name}**`);
    if (start === -1) throw new Error(`Resume is missing ${name}; check its sharing settings and export format.`);
    const end = lines.findIndex((line, index) => index > start && /^\*\*[A-Z ]+\*\*$/.test(line.trim()));
    return lines.slice(start + 1, end === -1 ? undefined : end);
  }

  function entries(sectionLines: string[]) {
    const result: { heading: string; bullets: string[] }[] = [];
    for (const rawLine of sectionLines) {
      const line = rawLine.trim();
      if (!line || line === "---") continue;
      if (line.startsWith("* ")) {
        const entry = result.at(-1);
        if (!entry) throw new Error("Resume Bullet has no entry heading.");
        entry.bullets.push(line.slice(2));
      } else if (line.includes(" | ")) {
        result.push({ heading: line, bullets: [] });
      } else {
        throw new Error(`Unrecognized Resume line: ${line}`);
      }
    }
    if (!result.length) throw new Error("Resume section has no entries.");
    return result;
  }

  const roles = entries(section("EXPERIENCE")).map(({ heading, bullets }) => {
    const fields = heading.split(" | ");
    if (fields.length !== 3) throw new Error(`Expected Title | Employer | Dates: ${heading}`);
    const [title, employer, dates] = fields;
    return { title, employer, dates, bullets };
  });
  const projects = entries(section("PROJECTS")).map(({ heading, bullets }) => ({
    name: heading.split(" | ")[0],
    heading,
    bullets,
  }));
  return { roles, projects };
}

async function download(format: "md" | "pdf") {
  const url = new URL(resumeDocUrl);
  url.pathname = url.pathname.replace(/\/edit\/?$/, "/export");
  url.search = `?format=${format}`;
  url.hash = "";
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`Resume download failed: HTTP ${response.status}`);
  return response;
}

export async function loadResume() {
  return parseResume(await (await download("md")).text());
}

async function saveSnapshot(snapshotDir: string, label: string | undefined) {
  const markdown = await (await download("md")).text();
  parseResume(markdown);
  const pdf = new Uint8Array(await (await download("pdf")).arrayBuffer());
  await mkdir(snapshotDir, { recursive: true });
  const files = await readdir(snapshotDir);
  const dated = await Promise.all(
    files.filter(name => /^\d{4}-\d{2}-\d{2}.*\.md$/.test(name)).map(async name => ({ name, mtime: (await stat(join(snapshotDir, name))).mtimeMs })),
  );
  const newest = dated.sort((a, b) => a.name.slice(0, 10).localeCompare(b.name.slice(0, 10)) || a.mtime - b.mtime || a.name.length - b.name.length).at(-1);
  if (newest && (await readFile(join(snapshotDir, newest.name), "utf8")) === markdown) {
    return { saved: [], unchanged: newest.name };
  }
  const localIsoDate = new Date().toLocaleDateString("en-CA");
  const slug = label
    ?.replace(/\d{4}-\d{2}-\d{2}/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const stem = slug ? `${localIsoDate}-${slug}` : localIsoDate;
  let base = stem;
  for (let n = 2; files.includes(`${base}.md`) || files.includes(`${base}.pdf`); n++) base = `${stem}-${n}`;
  await writeFile(join(snapshotDir, `${base}.pdf`), pdf);
  await writeFile(join(snapshotDir, `${base}.md`), markdown);
  return { saved: [`${base}.md`, `${base}.pdf`] };
}

export function diffBullets(stored: string[], live: string[]) {
  return {
    added: live.filter(bullet => !stored.includes(bullet)),
    removed: stored.filter(bullet => !live.includes(bullet)),
  };
}

async function loadCollection<T extends Role | Project>(options: Options, collection: "roles" | "projects") {
  const slugs = (await readdir(join(options.contentDir, collection)))
    .filter(name => name.endsWith(".ts") && name !== "index.ts")
    .map(name => name.slice(0, -3));
  return Promise.all(slugs.sort().map(slug => loadEntry<T>(options, collection, slug)));
}

async function drift(options: Options) {
  const resume = await loadResume();
  const sides = [
    { kind: "role", live: resume.roles.map(r => ({ name: r.employer, bullets: r.bullets })), entries: (await loadCollection<Role>(options, "roles")).map(e => ({ name: e.employer, entry: e })) },
    { kind: "project", live: resume.projects, entries: (await loadCollection<Project>(options, "projects")).map(e => ({ name: e.title, entry: e })) },
  ] as const;
  const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
  const report = {
    stale: [] as { kind: string; slug: string; added: string[]; removed: string[] }[],
    notInPortfolio: [] as { kind: string; name: string }[],
    notInResume: [] as { kind: string; slug: string }[],
  };
  for (const { kind, live, entries } of sides) {
    for (const { name } of live) {
      if (!entries.some(e => same(e.name, name))) report.notInPortfolio.push({ kind, name });
    }
    for (const { name, entry } of entries) {
      const match = live.find(l => same(l.name, name));
      if (!match) report.notInResume.push({ kind, slug: entry.slug });
      else if (entry.detail) {
        const diff = diffBullets(entry.detail.resumeBullets, match.bullets);
        if (diff.added.length || diff.removed.length) report.stale.push({ kind, slug: entry.slug, ...diff });
      }
    }
  }
  return report;
}

const usage = 'Usage: pnpm --silent resume [role <slug|"Employer"> | project <slug|"Name"> | save ["label"] | drift | pdf [--check]]';

export interface ResumeOptions extends Options {
  snapshotDir: string;
}

export const defaultResumeOptions: ResumeOptions = {
  ...defaultOptions,
  snapshotDir: new URL("../resume/snapshots", import.meta.url).pathname,
};

export async function runResume(args: string[], options: ResumeOptions = defaultResumeOptions) {
  const [kind, target] = args;
  if (kind === "save" && args.length <= 2) return saveSnapshot(options.snapshotDir, target);
  if (kind === "drift" && args.length === 1) return drift(options);
  if (kind === "pdf" && args.length === 1) return renderResumePdf();
  if (kind === "pdf" && args.length === 2 && target === "--check") return checkResumePdf();
  if (args.length !== 0 && (args.length !== 2 || !["role", "project"].includes(kind) || !target.trim())) {
    throw new Error(usage);
  }
  const resume = await loadResume();
  if (!kind) return resume;
  const entry = await loadEntry<Role | Project>(options, kind === "role" ? "roles" : "projects", target).catch(() => undefined);
  const name = entry ? ("employer" in entry ? entry.employer : entry.title) : target;
  const matches = kind === "role"
    ? resume.roles.filter(role => role.employer.toLowerCase() === name.toLowerCase())
    : resume.projects.filter(project => project.name.toLowerCase() === name.toLowerCase());
  const absentProject = kind === "project" && entry && !matches.length;
  if (matches.length !== 1 && !absentProject) {
    throw new Error(`Expected one ${kind} named "${name}"; found ${matches.length}. Run pnpm --silent resume to list entries.`);
  }
  const match = matches[0] ?? { name, heading: null, bullets: [] };
  if (!entry?.detail) return match;
  return { ...match, resumeDiff: diffBullets(entry.detail.resumeBullets, match.bullets) };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runResume(process.argv.slice(2)).then(
    result => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`),
    error => {
      console.error(error.message);
      process.exitCode = 1;
    },
  );
}
