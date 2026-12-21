import { formatResumeDates } from "@/lib/dates";

export interface ResumeLink {
  label: string;
  url: string;
}

interface ResumeRole {
  title: string;
  employer: string;
  start: string;
  end: string | null;
}

function address(url: string): string {
  if (url.startsWith("mailto:")) return url.slice("mailto:".length);
  const { host, pathname } = new URL(url);
  return `${host.replace(/^www\./, "")}${pathname.replace(/\/$/, "")}`;
}

export function resumeContacts(socials: { href: string }[], siteUrl: string): ResumeLink[] {
  return [...socials.map(({ href }) => href), siteUrl].map(url => ({ label: address(url), url }));
}

export function resumeProjectLinks(repo: string, links: ResumeLink[]): ResumeLink[] {
  return [{ label: "GitHub", url: `https://github.com/${repo}` }, ...links];
}

export function resumeRoleLine(role: ResumeRole): string[] {
  return [role.title, role.employer, formatResumeDates(role)];
}
