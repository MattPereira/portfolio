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

export type ResumeContact = string | ResumeLink;

function socialLinks(socials: { id: string; href: string }[], ids: string[]): ResumeLink[] {
  return ids.flatMap(id => socials.filter(social => social.id === id).map(({ href }) => ({ label: address(href), url: href })));
}

export function resumeContactLines(
  location: string,
  socials: { id: string; href: string }[],
  siteUrl: string,
): ResumeContact[][] {
  return [
    [location, ...socialLinks(socials, ["email"])],
    [...socialLinks(socials, ["github", "linkedin"]), { label: address(siteUrl), url: siteUrl }],
  ];
}

export function resumeProjectLinks(repo: string, links: ResumeLink[]): ResumeLink[] {
  return [{ label: "GitHub", url: `https://github.com/${repo}` }, ...links];
}

export function resumeRoleLine(role: ResumeRole): string[] {
  return [role.title, role.employer, formatResumeDates(role)];
}
