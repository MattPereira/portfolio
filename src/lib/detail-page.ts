import { notFound } from "next/navigation";
import type { Detail } from "@/content/types";

type Entry = { slug: string; detail?: Detail };

/** Decides both whether a row links to a Detail Page and whether the page is generated. */
export function hasDetailPage<T extends Entry>(entry: T): entry is T & { detail: Detail } {
  return entry.detail !== undefined;
}

/** `generateStaticParams` for a collection's Detail Page route. */
export function detailPageParams(entries: Entry[]): { slug: string }[] {
  return entries.filter(hasDetailPage).map(({ slug }) => ({ slug }));
}

/** The entry a Detail Page route renders, or a 404 when it has no Detail Page. */
export function findDetailPageEntry<T extends Entry>(entries: T[], slug: string): T & { detail: Detail } {
  const entry = entries.find(candidate => candidate.slug === slug);
  if (entry === undefined || !hasDetailPage(entry)) notFound();
  return entry;
}

export interface DetailPageRouteProps {
  params: Promise<{ slug: string }>;
}
