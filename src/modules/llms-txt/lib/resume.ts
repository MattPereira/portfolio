import { resumeContactLines, resumeCredentialLine, resumeProjectLine, resumeRoleLine, type ResumeLinePart } from "@/lib/resume-layout";
import type { CredentialInput, LinkInput, ResumeExperienceInput, ResumeInput, ResumeProjectInput } from "./types";

export const resumeMarkdownPath = "/resume.md";

function link({ label, url }: LinkInput): string {
  return `[${label}](${url})`;
}

function text(part: ResumeLinePart): string {
  return typeof part === "string" ? part : link(part);
}

function entry(heading: ResumeLinePart[], bullets: string[]): string {
  return [`### ${heading.map(text).join(" | ")}`, "", ...bullets.map(bullet => `- ${bullet}`)].join("\n");
}

function section(heading: string, blocks: string[]): string {
  return [`## ${heading}`, ...blocks].join("\n\n");
}

function experienceEntry({ role, bullets }: ResumeExperienceInput): string {
  return entry(resumeRoleLine(role), bullets);
}

function projectEntry({ project, links, bullets }: ResumeProjectInput): string {
  return entry(resumeProjectLine(project, links), bullets);
}

function credentialEntry(credential: CredentialInput): string {
  return entry(resumeCredentialLine(credential), credential.bullets);
}

export function renderResumeMarkdown(resume: ResumeInput, siteUrl: string): string {
  const contacts = resumeContactLines(resume.owner.location, resume.socials, siteUrl)
    .flat()
    .map(text);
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
