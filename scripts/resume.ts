import { execFileSync } from "node:child_process";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import type { Project, Resume, Role } from "../src/content/types.ts";
import { defaultOptions, loadEntry, type Options } from "./entries.ts";
import { checkResumePdf, renderResumePdf } from "./resume-pdf.ts";

interface Listed {
  slug: string;
  name: string;
}

interface OnResume extends Listed {
  bullets: string[];
}

interface InPortfolio extends Listed {
  resumeBullets?: string[];
}

async function loadCollection<T extends Role | Project>(options: Options, collection: "roles" | "projects") {
  const slugs = (await readdir(join(options.contentDir, collection)))
    .filter(name => name.endsWith(".ts") && name !== "index.ts")
    .map(name => name.slice(0, -3));
  return Promise.all(slugs.sort().map(slug => loadEntry<T>(options, collection, slug)));
}

const kinds = {
  role: {
    nameField: "employer",
    onResume: (resume: Resume) => resume.experience.map(({ role, bullets }) => ({ slug: role.slug, name: role.employer, bullets })),
    inPortfolio: async (options: Options) =>
      (await loadCollection<Role>(options, "roles")).map(role => ({ slug: role.slug, name: role.employer, resumeBullets: role.detail?.resumeBullets })),
  },
  project: {
    nameField: "name",
    onResume: (resume: Resume) => resume.projects.map(({ project, bullets }) => ({ slug: project.slug, name: project.title, bullets })),
    inPortfolio: async (options: Options) =>
      (await loadCollection<Project>(options, "projects")).map(project => ({
        slug: project.slug,
        name: project.title,
        resumeBullets: project.detail?.resumeBullets,
      })),
  },
} as const;

type Kind = keyof typeof kinds;

interface KindEntries {
  kind: Kind;
  onResume: OnResume[];
  inPortfolio: InPortfolio[];
}

async function loadResume(options: Options) {
  const exports: { resume?: Resume } = await import(pathToFileURL(join(options.contentDir, "resume.ts")).href);
  if (!exports.resume) throw new Error(`${options.contentDir}/resume.ts exports no resume.`);
  return exports.resume;
}

async function loadEntries(options: Options, kind: Kind): Promise<KindEntries> {
  const [resume, inPortfolio] = await Promise.all([loadResume(options), kinds[kind].inPortfolio(options)]);
  return { kind, onResume: kinds[kind].onResume(resume), inPortfolio };
}

function summarize(kind: Kind, { slug, name }: Listed, bullets: string[]) {
  return { slug, [kinds[kind].nameField]: name, bullets };
}

export function diffBullets(stored: string[], onResume: string[]) {
  return {
    added: onResume.filter(bullet => !stored.includes(bullet)),
    removed: stored.filter(bullet => !onResume.includes(bullet)),
  };
}

async function list(options: Options) {
  const [roles, projects] = await Promise.all((["role", "project"] as const).map(kind => loadEntries(options, kind)));
  return {
    roles: roles.onResume.map(entry => summarize("role", entry, entry.bullets)),
    projects: projects.onResume.map(entry => summarize("project", entry, entry.bullets)),
  };
}

async function select(options: Options, kind: Kind, target: string) {
  const { onResume, inPortfolio } = await loadEntries(options, kind);
  const candidates: Listed[] = [...inPortfolio, ...onResume.filter(entry => !inPortfolio.some(file => file.slug === entry.slug))];
  const bySlug = candidates.filter(entry => entry.slug === target);
  const matches = bySlug.length ? bySlug : candidates.filter(entry => entry.name.toLowerCase() === target.toLowerCase());
  if (matches.length > 1) throw new Error(`${matches.length} ${kind}s named "${target}"; pass a slug instead.`);
  if (!matches.length) throw new Error(`No ${kind} "${target}". Run pnpm --silent resume to list entries.`);
  const [entry] = matches;
  const bullets = onResume.find(onResumeEntry => onResumeEntry.slug === entry.slug)?.bullets ?? [];
  const stored = inPortfolio.find(file => file.slug === entry.slug)?.resumeBullets;
  const result = summarize(kind, entry, bullets);
  if (!stored) return result;
  return { ...result, resumeDiff: diffBullets(stored, bullets) };
}

async function drift(options: Options) {
  const byKind = await Promise.all((["role", "project"] as const).map(kind => loadEntries(options, kind)));
  const report = {
    stale: [] as { kind: Kind; slug: string; added: string[]; removed: string[] }[],
    notInPortfolio: [] as { kind: Kind; name: string }[],
    notInResume: [] as { kind: Kind; slug: string }[],
  };
  for (const { kind, onResume, inPortfolio } of byKind) {
    for (const entry of onResume) {
      if (!inPortfolio.some(file => file.slug === entry.slug)) report.notInPortfolio.push({ kind, name: entry.name });
    }
    for (const file of inPortfolio) {
      const match = onResume.find(entry => entry.slug === file.slug);
      if (!match) report.notInResume.push({ kind, slug: file.slug });
      else if (file.resumeBullets) {
        const diff = diffBullets(file.resumeBullets, match.bullets);
        if (diff.added.length || diff.removed.length) report.stale.push({ kind, slug: file.slug, ...diff });
      }
    }
  }
  return report;
}

async function renderAndStageResumePdf() {
  const result = await renderResumePdf();
  execFileSync("git", ["add", result.rendered]);
  return result;
}

const usage = 'Usage: pnpm --silent resume [role <slug|"Employer"> | project <slug|"Name"> | drift | pdf [--check]]';

export async function runResume(args: string[], options: Options = defaultOptions) {
  const [command, target] = args;
  if (!command) return list(options);
  if (command === "drift" && args.length === 1) return drift(options);
  if (command === "pdf" && args.length === 1) return renderAndStageResumePdf();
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
