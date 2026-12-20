import type { DetailInput, DetailPageInput, ProjectInput, RoleInput } from "./types";

export type DetailPageKind = DetailPageInput["kind"];

/** Site-relative path of a Detail Page, e.g. `/roles/acme`. */
export function detailPagePath(kind: DetailPageKind, slug: string): string {
  return `/${kind}s/${slug}`;
}

/** Site-relative path of a Detail Page's Markdown Twin, e.g. `/roles/acme.md`. */
export function markdownTwinPath(kind: DetailPageKind, slug: string): string {
  return `${detailPagePath(kind, slug)}.md`;
}

function hasDetailPage<T extends RoleInput | ProjectInput>(entry: T): entry is T & { detail: DetailInput } {
  return entry.detail !== undefined;
}

/** Every Role then every Project with a Detail Page, in site order. */
export function detailPages({ roles, projects }: { roles: RoleInput[]; projects: ProjectInput[] }): DetailPageInput[] {
  return [
    ...roles.filter(hasDetailPage).map(role => ({ kind: "role" as const, role })),
    ...projects.filter(hasDetailPage).map(project => ({ kind: "project" as const, project })),
  ];
}
