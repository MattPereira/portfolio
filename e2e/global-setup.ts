import type { TestProject } from "vitest/node";
import { buildAndServeSite } from "../scripts/serve-site.ts";

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

export default async function setup(project: TestProject) {
  const { baseUrl, stop } = await buildAndServeSite();
  project.provide("baseUrl", baseUrl);
  return stop;
}
