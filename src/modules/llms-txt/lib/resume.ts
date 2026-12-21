import { formatResumeDates } from "@/lib/dates";
import type { CredentialInput, LinkInput, ResumeExperienceInput, ResumeInput, ResumeProjectInput } from "./types";

export const resumeMarkdownPath = "/resume.md";

function link({ label, url }: LinkInput): string {
  return `[${label}](${url})`;
}

function entry(heading: string[], bullets: string[]): string {
  return [`### ${heading.join(" | ")}`, "", ...bullets.map(bullet => `- ${bullet}`)].join("\n");
}

function section(heading: string, blocks: string[]): string {
  return [`## ${heading}`, ...blocks].join("\n\n");
}

function experienceEntry({ role, bullets }: ResumeExperienceInput): string {
  return entry([role.title, role.employer, formatResumeDates(role)], bullets);
}

function projectEntry({ project, links, bullets }: ResumeProjectInput): string {
  const repoLink = { label: "GitHub", url: `https://github.com/${project.repo}` };
  return entry([project.title, ...[repoLink, ...links].map(link)], bullets);
}

function credentialEntry(credential: CredentialInput): string {
  const institution =
    credential.url === null ? credential.institution : link({ label: credential.institution, url: credential.url });
  return entry([credential.title, institution, formatResumeDates(credential)], credential.bullets);
}

export function renderResumeMarkdown(resume: ResumeInput, siteUrl: string): string {
  const contacts = [
    ...resume.socials.map(({ label, href }) => link({ label, url: href })),
    link({ label: "Portfolio", url: siteUrl }),
    resume.owner.location,
  ];
  const blocks = [
    `# ${resume.owner.name} | ${resume.owner.headline}`,
    contacts.join(" | "),
    resume.summary,
    section("Experience", resume.experience.map(experienceEntry)),
    section("Projects", resume.projects.map(projectEntry)),
    section("Skills", [resume.skills.map(skill => `- ${skill}`).join("\n")]),
    section("Education", resume.credentials.map(credentialEntry)),
  ];
  return `${blocks.join("\n\n")}\n`;
}
