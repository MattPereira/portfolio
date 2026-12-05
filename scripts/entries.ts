import { pathToFileURL } from "node:url";
import type { Project, Role } from "../src/content/types.ts";

export interface Options {
  /** Where `roles/<slug>.ts` and `projects/<slug>.ts` live. */
  contentDir: string;
}

export const defaultOptions: Options = { contentDir: new URL("../src/content", import.meta.url).pathname };

export async function loadEntry<T extends Role | Project>(options: Options, collection: "roles" | "projects", slug: string) {
  const file = pathToFileURL(`${options.contentDir}/${collection}/${slug}.ts`).href;
  const exports: Record<string, T> = await import(file).catch(() => {
    throw new Error(`No ${collection} entry with slug "${slug}" in ${options.contentDir}.`);
  });
  const entry = Object.values(exports).find((value) => value?.slug === slug);
  if (!entry) throw new Error(`${file} exports no entry with slug "${slug}".`);
  return entry;
}
