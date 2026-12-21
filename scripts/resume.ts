import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Project, Resume, Role } from "../src/content/types.ts";
import { defaultOptions, loadEntry, type Options } from "./entries.ts";
import { checkResumePdf, renderResumePdf } from "./resume-pdf.ts";

type Kind = "role" | "project";

interface Side {
  kind: Kind;
  live: { entry: Role | Project; bullets: string[] }[];
  files: (Role | Project)[];
}

const nameOf = (entry: Role | Project) => ("employer" in entry ? entry.employer : entry.title);

async function loadResume(options: Options) {
  const exports: { resume?: Resume } = await import(pathToFileURL(join(options.contentDir, "resume.ts")).href);
  if (!exports.resume) throw new Error(`${options.contentDir}/resume.ts exports no resume.`);
  return exports.resume;
}

async function loadCollection<T extends Role | Project>(options: Options, collection: "roles" | "projects") {
  const slugs = (await readdir(join(options.contentDir, collection)))
    .filter(name => name.endsWith(".ts") && name !== "index.ts")
    .map(name => name.slice(0, -3));
  return Promise.all(slugs.sort().map(slug => loadEntry<T>(options, collection, slug)));
}

async function loadSide(options: Options, kind: Kind): Promise<Side> {
  const resume = await loadResume(options);
  if (kind === "role") {
    return { kind, live: resume.experience.map(e => ({ entry: e.role, bullets: e.bullets })), files: await loadCollection<Role>(options, "roles") };
  }
  return { kind, live: resume.projects.map(p => ({ entry: p.project, bullets: p.bullets })), files: await loadCollection<Project>(options, "projects") };
}

function summarize(kind: Kind, entry: Role | Project, bullets: string[]) {
  return kind === "role" ? { slug: entry.slug, employer: nameOf(entry), bullets } : { slug: entry.slug, name: nameOf(entry), bullets };
}

export function diffBullets(stored: string[], live: string[]) {
  return {
    added: live.filter(bullet => !stored.includes(bullet)),
    removed: stored.filter(bullet => !live.includes(bullet)),
  };
}

async function list(options: Options) {
  const [roles, projects] = await Promise.all((["role", "project"] as const).map(kind => loadSide(options, kind)));
  return {
    roles: roles.live.map(({ entry, bullets }) => summarize("role", entry, bullets)),
    projects: projects.live.map(({ entry, bullets }) => summarize("project", entry, bullets)),
  };
}

async function select(options: Options, kind: Kind, target: string) {
  const { live, files } = await loadSide(options, kind);
  const candidates = [...files, ...live.map(l => l.entry).filter(entry => !files.some(file => file.slug === entry.slug))];
  const bySlug = candidates.filter(entry => entry.slug === target);
  const matches = bySlug.length ? bySlug : candidates.filter(entry => nameOf(entry).toLowerCase() === target.toLowerCase());
  if (matches.length > 1) throw new Error(`${matches.length} ${kind}s named "${target}"; pass a slug instead.`);
  if (!matches.length) throw new Error(`No ${kind} "${target}". Run pnpm --silent resume to list entries.`);
  const [entry] = matches;
  const bullets = live.find(l => l.entry.slug === entry.slug)?.bullets ?? [];
  const file = files.find(f => f.slug === entry.slug);
  const result = summarize(kind, entry, bullets);
  if (!file?.detail) return result;
  return { ...result, resumeDiff: diffBullets(file.detail.resumeBullets, bullets) };
}

async function drift(options: Options) {
  const sides = await Promise.all((["role", "project"] as const).map(kind => loadSide(options, kind)));
  const report = {
    stale: [] as { kind: Kind; slug: string; added: string[]; removed: string[] }[],
    notInPortfolio: [] as { kind: Kind; name: string }[],
    notInResume: [] as { kind: Kind; slug: string }[],
  };
  for (const { kind, live, files } of sides) {
    for (const { entry } of live) {
      if (!files.some(file => file.slug === entry.slug)) report.notInPortfolio.push({ kind, name: nameOf(entry) });
    }
    for (const file of files) {
      const match = live.find(l => l.entry.slug === file.slug);
      if (!match) report.notInResume.push({ kind, slug: file.slug });
      else if (file.detail) {
        const diff = diffBullets(file.detail.resumeBullets, match.bullets);
        if (diff.added.length || diff.removed.length) report.stale.push({ kind, slug: file.slug, ...diff });
      }
    }
  }
  return report;
}

const usage = 'Usage: pnpm --silent resume [role <slug|"Employer"> | project <slug|"Name"> | drift | pdf [--check]]';

export async function runResume(args: string[], options: Options = defaultOptions) {
  const [command, target] = args;
  if (!command) return list(options);
  if (command === "drift" && args.length === 1) return drift(options);
  if (command === "pdf" && args.length === 1) return renderResumePdf();
  if (command === "pdf" && args.length === 2 && target === "--check") return checkResumePdf();
  if ((command === "role" || command === "project") && args.length === 2 && target.trim()) return select(options, command, target);
  throw new Error(usage);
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
