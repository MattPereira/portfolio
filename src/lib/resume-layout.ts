import { formatResumeDates, type DateRange } from "@/lib/dates";

export interface ResumeLink {
  label: string;
  screenLabel?: string;
  url: string;
}

export interface ResumeSocial {
  id: string;
  href: string;
}

interface ResumeRole extends DateRange {
  title: string;
  employer: string;
  location: string;
}

interface ResumeProject extends DateRange {
  title: string;
  repo: string;
}

interface ResumeCredential extends DateRange {
  title: string;
  institution: string;
  url: string | null;
}

export type ResumeLinePart = string | ResumeLink;

function address(url: string): string {
  if (url.startsWith("mailto:")) return url.slice("mailto:".length);
  const { host, pathname } = new URL(url);
  return `${host.replace(/^www\./, "")}${pathname.replace(/\/$/, "")}`;
}

function addressLink(url: string): ResumeLink {
  return { label: address(url), url };
}

function socialLinks(socials: ResumeSocial[], ids: string[]): ResumeLink[] {
  return ids.flatMap(id => socials.filter(social => social.id === id).map(({ href }) => addressLink(href)));
}

export function resumeContactLines(location: string, socials: ResumeSocial[], siteUrl: string): ResumeLinePart[][] {
  return [[location, ...socialLinks(socials, ["email", "linkedin", "github"]), addressLink(siteUrl)]];
}

export function resumeRoleLine(role: ResumeRole): string[] {
  return [role.title, role.employer, role.location, formatResumeDates(role)];
}

export function resumeProjectLine(project: ResumeProject, links: ResumeLink[]): ResumeLinePart[] {
  const repoLink = { label: "GitHub", url: `https://github.com/${project.repo}` };
  return [
    project.title,
    ...[repoLink, ...links].map(({ label, url }) => ({ ...addressLink(url), screenLabel: label })),
    formatResumeDates(project),
  ];
}

export function resumeCredentialLine(credential: ResumeCredential): ResumeLinePart[] {
  const institution =
    credential.url === null ? credential.institution : { label: credential.institution, url: credential.url };
  return [credential.title, institution, formatResumeDates(credential)];
}
