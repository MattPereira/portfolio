export type YearMonth = `${number}-${number}`;

export type RepoName = `${string}/${string}`;

export interface DateRange {
  start: YearMonth;
  end: YearMonth | null;
}

export interface Logo {
  src: string;
  alt: string;
  opticalScale?: number;
}

export interface CodeArtifact {
  kind: "pr" | "repo" | "commit";
  title: string;
  repo: RepoName;
  url: string;
}

export interface Highlight {
  heading: string;
  body: string;
  artifacts: CodeArtifact[];
}

export interface DetailLink {
  label: string;
  url: string;
}

export interface Detail {
  subtitle: string;
  links: DetailLink[];
  lede: string;
  stack: string[];
  highlights: Highlight[];
  resumeBullets: string[];
}

export interface Role extends DateRange {
  slug: string;
  title: string;
  employer: string;
  location: string;
  logo: Logo;
  summary: string;
  repos: RepoName[];
  detail?: Detail;
}

export interface Credential extends DateRange {
  slug: string;
  title: string;
  institution: string;
  logo: Logo;
  bullets: string[];
  end: YearMonth;
  url: string | null;
}

export interface Thumbnail {
  light: string;
  dark: string;
}

export interface Project extends DateRange {
  slug: string;
  title: string;
  summary: string;
  repo: RepoName;
  url: string;
  thumbnail: Thumbnail | null;
  showStars?: boolean;
  detail?: Detail;
}

export interface Video {
  slug: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
}

export interface ProofLink {
  label: string;
  url: string;
}

export interface HackathonWin {
  slug: string;
  title: string;
  date: string;
  links: ProofLink[];
  repoName: string | null;
  thumbnail: Thumbnail | null;
}

export interface JobSearch {
  facts: { label: string; value: string }[];
  targetRoles: string[];
  superpowers: string[];
  excitingWork: string[];
}

export interface ResumeExperience {
  role: Role;
  bullets: string[];
}

export interface ResumeProject {
  project: Project;
  links: DetailLink[];
  bullets: string[];
}

export interface Resume {
  summary: string;
  experience: ResumeExperience[];
  projects: ResumeProject[];
  skills: string[];
}
