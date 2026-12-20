import { formatDates } from "@/lib/dates";
import { markdownTwinPath } from "./detail-pages";
import type { CredentialInput, HackathonWinInput, IndexContent, ProjectInput, RoleInput, VideoInput } from "./types";

function link(text: string, url: string): string {
  return `[${text}](${url})`;
}

/** A Role or Project line: linked to its Markdown Twin when it has a Detail Page, plain text otherwise. */
function rowLine(name: string, mdUrl: string, hasDetailPage: boolean, rest: string): string {
  return `- ${hasDetailPage ? link(name, mdUrl) : name}: ${rest}`;
}

function roleLine(role: RoleInput, siteUrl: string): string {
  const name = `${role.title} | ${role.employer}`;
  const mdUrl = `${siteUrl}${markdownTwinPath("role", role.slug)}`;
  return rowLine(name, mdUrl, role.detail !== undefined, `${role.summary} (${formatDates(role)})`);
}

function projectLine(project: ProjectInput, siteUrl: string): string {
  const name = `${project.title} | ${project.repo}`;
  const mdUrl = `${siteUrl}${markdownTwinPath("project", project.slug)}`;
  return rowLine(name, mdUrl, project.detail !== undefined, project.summary);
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

export function renderIndexMarkdown(content: IndexContent, siteUrl: string): string {
  const header = [
    `# ${content.owner.name}`,
    "",
    `> ${content.owner.headline}. ${content.owner.tagline}`,
    "",
    `- ${link("Site", siteUrl)}`,
    `- ${link("Resume", content.resumeUrl)}`,
    ...content.socials.map(({ label, href }) => `- ${link(label, href)}`),
  ].join("\n");

  // Section order and headings mirror the site's nav.
  const blocks = [
    header,
    section("Experience", content.roles.map(role => roleLine(role, siteUrl))),
    section("Projects", content.projects.map(project => projectLine(project, siteUrl))),
    section("Videos", [`- ${link("See the playlist", content.videosPlaylistUrl)}`, ...content.videos.map(videoLine)]),
    section("Hackathons", content.hackathonWins.flatMap(hackathonWinLines)),
    section("Education", content.credentials.flatMap(credentialLines)),
    section("Optional", [
      `- ${link("Full content", `${siteUrl}/llms-full.txt`)}: This index followed by every Role and Project Detail Page`,
    ]),
  ];
  return `${blocks.join("\n\n")}\n`;
}
