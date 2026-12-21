import type { DetailInput, DetailPageInput, ProjectInput, RoleInput } from "./types";

export type DetailPageKind = DetailPageInput["kind"];

export function detailPagePath(kind: DetailPageKind, slug: string): string {
  return `/${kind}s/${slug}`;
}

export function markdownTwinPath(kind: DetailPageKind, slug: string): string {
  return `${detailPagePath(kind, slug)}.md`;
}

function hasDetailPage<T extends RoleInput | ProjectInput>(entry: T): entry is T & { detail: DetailInput } {
  return entry.detail !== undefined;
}

export function detailPages({ roles, projects }: { roles: RoleInput[]; projects: ProjectInput[] }): DetailPageInput[] {
  return [
    ...roles.filter(hasDetailPage).map(role => ({ kind: "role" as const, role })),
    ...projects.filter(hasDetailPage).map(project => ({ kind: "project" as const, project })),
  ];
}
