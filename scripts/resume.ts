import { pathToFileURL } from "node:url";
import { resumeUrl } from "../src/content/site.ts";

export function parseResume(markdown: string) {
  const lines = markdown.replace(/\\([|\-])/g, "$1").split(/\r?\n/).map(line => line.trimEnd());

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

export async function loadResume() {
  const url = new URL(resumeUrl);
  url.pathname = url.pathname.replace(/\/edit\/?$/, "/export");
  url.search = "?format=md";
  url.hash = "";
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`Resume download failed: HTTP ${response.status}`);
  return parseResume(await response.text());
}

async function main(args: string[]) {
  const [kind, name] = args;
  if (args.length !== 0 && (args.length !== 2 || !["role", "project"].includes(kind) || !name.trim())) {
    throw new Error('Usage: pnpm resume [role "Employer" | project "Name"]');
  }
  const resume = await loadResume();
  if (!kind) return resume;
  const matches = kind === "role"
    ? resume.roles.filter(role => role.employer.toLowerCase() === name.toLowerCase())
    : resume.projects.filter(project => project.name.toLowerCase() === name.toLowerCase());
  if (matches.length !== 1) throw new Error(`Expected one ${kind} named "${name}"; found ${matches.length}. Run pnpm resume to list entries.`);
  return matches[0];
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then(
    result => process.stdout.write(`${JSON.stringify(result, null, 2)}\n`),
    error => {
      console.error(error.message);
      process.exitCode = 1;
    },
  );
}
