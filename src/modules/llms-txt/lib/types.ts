import type { ResumeSocial } from "@/lib/resume-layout";

export interface DateRangeInput {
  start: string;
  end: string | null;
}

export interface LinkInput {
  label: string;
  url: string;
}

export interface CodeArtifactInput {
  kind: "pr" | "repo" | "commit";
  title: string;
  repo: string;
  url: string;
}

export interface HighlightInput {
  heading: string;
  body: string;
  artifacts: CodeArtifactInput[];
}

export interface DetailInput {
  subtitle: string;
  links: LinkInput[];
  lede: string;
  stack: string[];
  highlights: HighlightInput[];
}

export interface RoleInput extends DateRangeInput {
  slug: string;
  title: string;
  employer: string;
  location: string;
  summary: string;
  detail?: DetailInput;
}

export interface ProjectInput extends DateRangeInput {
  slug: string;
  title: string;
  summary: string;
  repo: string;
  detail?: DetailInput;
}

export type DetailPageInput =
  | { kind: "role"; role: RoleInput & { detail: DetailInput } }
  | { kind: "project"; project: ProjectInput & { detail: DetailInput } };

export interface VideoInput {
  title: string;
  description: string;
  url: string;
}

export interface HackathonWinInput {
  title: string;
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

export type SectionId = "experience" | "projects" | "videos" | "hackathons" | "education";

export interface SectionInput {
  id: SectionId;
  label: string;
}

export interface JobSearchInput {
  facts: { label: string; value: string }[];
  targetRoles: string[];
  superpowers: string[];
  excitingWork: string[];
}

export interface IndexContent {
  sections: SectionInput[];
  owner: { name: string; headline: string; tagline: string; location: string };
  resumePdfUrl: string;
  socials: { label: string; href: string }[];
  jobSearch: JobSearchInput;
  roles: RoleInput[];
  projects: ProjectInput[];
  videos: VideoInput[];
  videosPlaylistUrl: string;
  hackathonWins: HackathonWinInput[];
  credentials: CredentialInput[];
}

export interface ResumeExperienceInput {
  role: DateRangeInput & { title: string; employer: string; location: string };
  bullets: string[];
}

export interface ResumeProjectInput {
  project: DateRangeInput & { title: string; repo: string };
  links: LinkInput[];
  bullets: string[];
}

export interface ResumeInput {
  owner: { name: string; location: string };
  socials: ResumeSocial[];
  summary: string;
  experience: ResumeExperienceInput[];
  projects: ResumeProjectInput[];
  skills: string[];
  credentials: CredentialInput[];
}
