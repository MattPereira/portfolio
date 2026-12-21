import { renderDetailPageMarkdown } from "./lib/markdown-twin";
import { detailPages } from "./lib/detail-pages";
import { renderIndexMarkdown } from "./lib/index-page";
import { renderResumeMarkdown } from "./lib/resume";
import type { DetailPageInput, IndexContent, ResumeInput } from "./lib/types";

export { markdownTwinPath } from "./lib/detail-pages";
export { resumeMarkdownPath } from "./lib/resume";
export type {
  CodeArtifactInput,
  CredentialInput,
  DateRangeInput,
  DetailInput,
  DetailPageInput,
  HackathonWinInput,
  HighlightInput,
  IndexContent,
  JobSearchInput,
  LinkInput,
  ProjectInput,
  ResumeExperienceInput,
  ResumeInput,
  ResumeProjectInput,
  RoleInput,
  SectionId,
  SectionInput,
  VideoInput,
} from "./lib/types";

export function renderIndex(content: IndexContent, siteUrl: string): string {
  return renderIndexMarkdown(content, siteUrl);
}

export function renderEntry(detailPage: DetailPageInput, siteUrl: string): string {
  return renderDetailPageMarkdown(detailPage, siteUrl);
}

export function renderResume(resume: ResumeInput, siteUrl: string): string {
  return renderResumeMarkdown(resume, siteUrl);
}

export function renderFull(content: IndexContent, siteUrl: string): string {
  return [renderIndex(content, siteUrl), ...detailPages(content).map(page => renderEntry(page, siteUrl))].join("\n");
}
