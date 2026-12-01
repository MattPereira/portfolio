import { readFileSync } from "node:fs";
import { vi } from "vitest";

/** Committed snapshots of the real READMEs, so tests break when their shape drifts. */
export function fixture(path: string): string {
  return readFileSync(new URL(`./fixtures/${path}`, import.meta.url), "utf8");
}

export const profileReadme = fixture("profile-readme.md");

/** Repo READMEs keyed by `owner/repo`, then by branch. */
type RepoReadmes = Record<string, Partial<Record<"main" | "master", string>>>;

/**
 * Serves the Profile README and Repo READMEs from raw.githubusercontent.com,
 * 404ing everything else. Returns every URL requested, in order.
 */
export function stubGitHub(profile: string, repos: RepoReadmes = {}): string[] {
  const fetched: string[] = [];

  vi.stubGlobal("fetch", async (url: string) => {
    fetched.push(url);
    const match = url.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/([^/]+)\/README\.md$/);

    if (match === null) return new Response("404: Not Found", { status: 404 });

    const [, slug, branch] = match;
    const body =
      slug === "MattPereira/MattPereira" && branch === "main"
        ? profile
        : repos[slug]?.[branch as "main" | "master"];

    return body === undefined ? new Response("404: Not Found", { status: 404 }) : new Response(body);
  });

  return fetched;
}

/** The real linked repos, as committed fixtures. */
export const realRepos: RepoReadmes = {
  "MattPereira/open-caddie": { main: fixture("repos/open-caddie.md") },
  "balancer/scaffold-balancer-v3": { main: fixture("repos/scaffold-balancer-v3.md") },
  "MattPereira/holdsight": { main: fixture("repos/holdsight.md") },
  "MattPereira/FundGuys": { main: fixture("repos/fundguys.md") },
};
