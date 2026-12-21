import { formatResumeDates, type DateRange } from "@/lib/dates";

export interface ResumeLink {
  label: string;
  url: string;
}

export interface ResumeSocial {
  id: string;
  href: string;
}

interface ResumeRole extends DateRange {
  title: string;
  employer: string;
}

interface ResumeProject {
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

function socialLinks(socials: ResumeSocial[], ids: string[]): ResumeLink[] {
  return ids.flatMap(id => socials.filter(social => social.id === id).map(({ href }) => ({ label: address(href), url: href })));
}

export function resumeContactLines(location: string, socials: ResumeSocial[], siteUrl: string): ResumeLinePart[][] {
  return [
    [location, ...socialLinks(socials, ["email"])],
    [...socialLinks(socials, ["github", "linkedin"]), { label: address(siteUrl), url: siteUrl }],
  ];
}

export function resumeRoleLine(role: ResumeRole): string[] {
  return [role.title, role.employer, formatResumeDates(role)];
}

export function resumeProjectLine(project: ResumeProject, links: ResumeLink[]): ResumeLinePart[] {
  return [project.title, { label: "GitHub", url: `https://github.com/${project.repo}` }, ...links];
}

export function resumeCredentialLine(credential: ResumeCredential): ResumeLinePart[] {
  const institution =
    credential.url === null ? credential.institution : { label: credential.institution, url: credential.url };
  return [credential.title, institution, formatResumeDates(credential)];
}
