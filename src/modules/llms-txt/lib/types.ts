/**
 * The module's own view of site content. Structurally compatible with
 * `src/content/types.ts`, which modules may not import; only the fields the
 * output may show are declared, so private or volatile ones can't be read.
 */

/** `YYYY-MM`; null `end` means ongoing. */
export interface DateRangeInput {
  start: string;
  end: string | null;
}

export interface LinkInput {
  label: string;
  url: string;
}

export interface RoleInput extends DateRangeInput {
  slug: string;
  title: string;
  employer: string;
  summary: string;
  /** Present exactly when the entry has a Detail Page. */
  detail?: object;
}

export interface ProjectInput {
  slug: string;
  title: string;
  summary: string;
  detail?: object;
}

export interface VideoInput {
  title: string;
  description: string;
  url: string;
}

export interface HackathonWinInput {
  title: string;
  /** Display date, e.g. `Feb 2024`. */
  date: string;
  links: LinkInput[];
  repoName: string | null;
}

export interface CredentialInput extends DateRangeInput {
  title: string;
  institution: string;
  bullets: string[];
  url: string | null;
}

export interface IndexContent {
  owner: { name: string; tagline: string };
  socials: { label: string; href: string }[];
  resumeUrl: string;
  roles: RoleInput[];
  projects: ProjectInput[];
  videos: VideoInput[];
  videosPlaylistUrl: string;
  hackathonWins: HackathonWinInput[];
  credentials: CredentialInput[];
}
