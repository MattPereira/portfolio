import type { RepoName } from "@/content/types";

/**
 * Cached for an hour, so the page stays static and is regenerated in the
 * background (ISR) rather than hitting GitHub's unauthenticated 60/hour limit.
 * Null on any failure: a missing count shouldn't break the build or the page.
 */
export async function fetchStarCount(repo: RepoName): Promise<number | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!response.ok) return null;
    const { stargazers_count } = (await response.json()) as { stargazers_count?: unknown };
    return typeof stargazers_count === "number" ? stargazers_count : null;
  } catch {
    return null;
  }
}
