import type { Detail } from "@/content/types";

/** Decides both whether a row links to a Detail Page and whether the page is generated. */
export function hasDetailPage<T extends { detail?: Detail }>(entry: T): entry is T & { detail: Detail } {
  return entry.detail !== undefined;
}
