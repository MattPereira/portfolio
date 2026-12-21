import { formatDates } from "@/lib/dates";
import { markdownTwinPath } from "./detail-pages";
import { resumeMarkdownPath } from "./resume";
import type {
  CredentialInput,
  HackathonWinInput,
  IndexContent,
  JobSearchInput,
  ProjectInput,
  RoleInput,
  SectionId,
  VideoInput,
} from "./types";

function link(text: string, url: string): string {
  return `[${text}](${url})`;
}

function rowLine(name: string, mdUrl: string, hasDetailPage: boolean, rest: string): string {
  return `- ${hasDetailPage ? link(name, mdUrl) : name}: ${rest}`;
}

function roleLine(role: RoleInput, siteUrl: string): string {
  const name = `${role.title} | ${role.employer}`;
  const mdUrl = `${siteUrl}${markdownTwinPath("role", role.slug)}`;
  return rowLine(name, mdUrl, role.detail !== undefined, `${role.summary} (${role.location}, ${formatDates(role)})`);
}

function projectLine(project: ProjectInput, siteUrl: string): string {
  const name = `${project.title} | ${project.repo}`;
  const mdUrl = `${siteUrl}${markdownTwinPath("project", project.slug)}`;
  return rowLine(name, mdUrl, project.detail !== undefined, `${project.summary} (${formatDates(project)})`);
}

function videoLine({ title, url, description }: VideoInput): string {
  return `- ${link(title, url)}: ${description}`;
}

function hackathonWinLines({ title, repoName, date, links }: HackathonWinInput): string[] {
  const name = repoName === null ? title : `${title} | ${repoName}`;
  return [`- ${name} (${date})`, ...links.map(({ label, url }) => `  - ${link(label, url)}`)];
}

function credentialLines(credential: CredentialInput): string[] {
  const name = `${credential.title} | ${credential.institution}`;
  const heading = credential.url === null ? name : link(name, credential.url);
  return [`- ${heading} (${formatDates(credential)})`, ...credential.bullets.map(bullet => `  - ${bullet}`)];
}

function section(heading: string, lines: string[]): string {
  return [`## ${heading}`, "", ...lines].join("\n");
}

function subsection(heading: string, lines: string[]): string {
  return [`### ${heading}`, "", ...lines].join("\n");
}

function jobSearchBlock({ facts, targetRoles, superpowers, excitingWork }: JobSearchInput): string {
  const bullets = (items: string[]) => items.map(item => `- ${item}`);
  return [
    section("Job Search", facts.map(({ label, value }) => `- ${label}: ${value}`)),
    subsection("Target Roles", targetRoles.map((title, i) => `${i + 1}. ${title}`)),
    subsection("Superpowers", bullets(superpowers)),
    subsection("Exciting Work", bullets(excitingWork)),
  ].join("\n\n");
}

export function renderIndexMarkdown(content: IndexContent, siteUrl: string): string {
  const header = [
    `# ${content.owner.name}`,
    "",
    `> ${content.owner.headline}, ${content.owner.location}. ${content.owner.tagline}`,
    "",
    `- ${link("Site", siteUrl)}`,
    `- ${link("Resume", `${siteUrl}${resumeMarkdownPath}`)}`,
    `- ${link("Resume PDF", `${siteUrl}${content.resumePdfUrl}`)}`,
    ...content.socials.map(({ label, href }) => `- ${link(label, href)}`),
  ].join("\n");

  const sectionLines: Record<SectionId, () => string[]> = {
    experience: () => content.roles.map(role => roleLine(role, siteUrl)),
    projects: () => content.projects.map(project => projectLine(project, siteUrl)),
    videos: () => [`- ${link("See the playlist", content.videosPlaylistUrl)}`, ...content.videos.map(videoLine)],
    hackathons: () => content.hackathonWins.flatMap(hackathonWinLines),
    education: () => content.credentials.flatMap(credentialLines),
  };

  const blocks = [
    header,
    jobSearchBlock(content.jobSearch),
    ...content.sections.map(({ id, label }) => section(label, sectionLines[id]())),
    section("Optional", [
      `- ${link("Full content", `${siteUrl}/llms-full.txt`)}: This index followed by every Role and Project Detail Page`,
    ]),
  ];
  return `${blocks.join("\n\n")}\n`;
}
